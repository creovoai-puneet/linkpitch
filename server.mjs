import { applyFirewall } from './firewall.mjs';
import http from 'node:http';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8080;

const DATA_DIR = process.env.LINKPITCH_DATA_DIR || '/tmp/linkpitch-data';
const STATE_FILE = path.join(DATA_DIR, 'server-state.json');

const GCP_PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || 'golden-stage-0xq1s';
const FIRESTORE_DB = process.env.LINKPITCH_FIRESTORE_DB || 'organic-engine-db';
const FIRESTORE_DOC_PATH = `projects/${GCP_PROJECT_ID}/databases/${FIRESTORE_DB}/documents/linkpitch_system/state_v1`;

fsSync.mkdirSync(DATA_DIR, { recursive: true });

// Salted scrypt hash for initial admin credentials (no plaintext password in source code)
const INITIAL_ADMIN = {
  username: 'puneet_admin',
  aliases: ['puneettakkar293@gmail.com'],
  salt: 'lp_9c4e71a2f6b843d0a1c5e8f29b34d7e6',
  passwordHash:
    '7518fe6f7de17c6792ead120c55b33dd687e82706e57fa6d1f7bc502f3e3eb18d85c9d3e4555368fb0da70e6df77839945bf658ab5b938ab9cefaf474a9e6969',
  sessionVersion: 1,
  updatedAt: '2027-01-01T00:00:00.000Z',
};

const INITIAL_SETTINGS = {
  merchantUpi: 'takkar.puneet123-2@okicici',
  supportEmail: 'puneettakkar293@gmail.com',
  proPriceInr: 99,
  featuredPriceInr: 299,
  proPriceUsd: 3,
  featuredPriceUsd: 9,
  autoApproveFreeKits: true,
};

function createDefaultState() {
  return {
    admin: { ...INITIAL_ADMIN },
    signingSecret: crypto.randomBytes(32).toString('hex'),
    settings: { ...INITIAL_SETTINGS },
    // Admin overrides & server-stored records
    creators: [],
    creatorOverrides: {}, // { [idOrHandleLower]: { plan?, hidden?, verified? } }
    deletedCreatorIds: [],
    campaigns: [],
    deletedCampaignIds: [],
    bookings: [],
    payments: [],
    visitors: [],
  };
}

function loadLocalState() {
  try {
    if (fsSync.existsSync(STATE_FILE)) {
      const parsed = JSON.parse(fsSync.readFileSync(STATE_FILE, 'utf8'));
      return {
        ...createDefaultState(),
        ...parsed,
        admin: { ...INITIAL_ADMIN, ...(parsed.admin || {}) },
        settings: { ...INITIAL_SETTINGS, ...(parsed.settings || {}) },
        creatorOverrides: parsed.creatorOverrides || {},
        deletedCreatorIds: Array.isArray(parsed.deletedCreatorIds) ? parsed.deletedCreatorIds : [],
        deletedCampaignIds: Array.isArray(parsed.deletedCampaignIds) ? parsed.deletedCampaignIds : [],
        creators: Array.isArray(parsed.creators) ? parsed.creators : [],
        campaigns: Array.isArray(parsed.campaigns) ? parsed.campaigns : [],
        bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
        payments: Array.isArray(parsed.payments) ? parsed.payments : [],
        visitors: Array.isArray(parsed.visitors) ? parsed.visitors : [],
      };
    }
  } catch (err) {
    console.error('Failed loading LinkPitch state:', err);
  }
  return createDefaultState();
}

let serverState = loadLocalState();

function persistLocalState() {
  try {
    fsSync.writeFileSync(STATE_FILE, JSON.stringify(serverState, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed saving LinkPitch local state:', err);
  }
}

async function getMetadataAccessToken() {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 1200);
    const res = await fetch(
      'http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token',
      {
        headers: { 'Metadata-Flavor': 'Google' },
        signal: ctrl.signal,
      }
    );
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = await res.json();
    return json.access_token || null;
  } catch {
    return null;
  }
}

async function syncFromFirestoreOnBoot() {
  const token = await getMetadataAccessToken();
  if (!token) return;
  try {
    const res = await fetch(`https://firestore.googleapis.com/v1/${FIRESTORE_DOC_PATH}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'X-Goog-User-Project': GCP_PROJECT_ID,
      },
    });
    if (!res.ok) return;
    const doc = await res.json();
    const rawJson = doc?.fields?.payloadJson?.stringValue;
    if (!rawJson) return;
    const remote = JSON.parse(rawJson);
    serverState = {
      ...serverState,
      ...remote,
      admin: { ...serverState.admin, ...(remote.admin || {}) },
      settings: { ...serverState.settings, ...(remote.settings || {}) },
    };
    persistLocalState();
  } catch {
    // Fallback to local state cleanly
  }
}

async function persistServerState() {
  if (serverState.visitors.length > 200) {
    serverState.visitors = serverState.visitors.slice(0, 200);
  }
  persistLocalState();
  const token = await getMetadataAccessToken();
  if (!token) return;
  try {
    await fetch(`https://firestore.googleapis.com/v1/${FIRESTORE_DOC_PATH}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'X-Goog-User-Project': GCP_PROJECT_ID,
      },
      body: JSON.stringify({
        fields: {
          payloadJson: { stringValue: JSON.stringify(serverState) },
          updatedAt: { stringValue: new Date().toISOString() },
        },
      }),
    });
  } catch {
    // Local persistence already succeeded
  }
}

syncFromFirestoreOnBoot();

// Brute-force login rate limiter per IP
const loginAttempts = new Map();
const MAX_ATTEMPTS = 8;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) return fwd.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

function checkLoginLimit(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now - entry.firstAt > LOGIN_WINDOW_MS) return { allowed: true };
  if (entry.count >= MAX_ATTEMPTS) {
    const retrySec = Math.ceil((LOGIN_WINDOW_MS - (now - entry.firstAt)) / 1000);
    return { allowed: false, retrySec };
  }
  return { allowed: true };
}

function recordFailedLogin(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now - entry.firstAt > LOGIN_WINDOW_MS) {
    loginAttempts.set(ip, { count: 1, firstAt: now });
  } else {
    entry.count += 1;
  }
}

function verifyPassword(password, salt, expectedHex) {
  try {
    const derived = crypto.scryptSync(String(password), String(salt), 64);
    const expected = Buffer.from(String(expectedHex), 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function issueAdminToken(username) {
  const expiresAt = Date.now() + 12 * 60 * 60 * 1000;
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      role: 'admin',
      ver: serverState.admin.sessionVersion,
      exp: expiresAt,
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', serverState.signingSecret)
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function parseCookies(req) {
  const raw = req.headers.cookie || '';
  const out = {};
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

function verifyAdminRequest(req) {
  let token = '';
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) token = authHeader.slice(7).trim();
  if (!token) token = parseCookies(req).lp_admin_session || '';
  if (!token || !token.includes('.')) return null;

  const [payloadB64, sig] = token.split('.');
  if (!payloadB64 || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', serverState.signingSecret)
    .update(payloadB64)
    .digest('base64url');

  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (payload.role !== 'admin') return null;
    if (payload.ver !== serverState.admin.sessionVersion) return null;
    if (typeof payload.exp !== 'number' || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function sendJson(res, statusCode, body, extraHeaders = {}) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(JSON.stringify(body));
}

function readJsonBody(req, maxBytes = 2 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

async function handleApi(req, res, pathname) {
  const method = (req.method || 'GET').toUpperCase();

  // 1. Health endpoint
  if (method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, {
      ok: true,
      service: 'linkpitch',
      creators: serverState.creators.length,
      campaigns: serverState.campaigns.length,
      bookings: serverState.bookings.length,
      payments: serverState.payments.length,
      visitors: serverState.visitors.length,
      timestamp: new Date().toISOString(),
    });
    return;
  }

  // 2. Self-hosted Visitor Tracking
  if (method === 'POST' && pathname === '/api/track-visit') {
    let body = {};
    try {
      body = await readJsonBody(req, 32 * 1024);
    } catch {
      body = {};
    }
    const ua = String(req.headers['user-agent'] || '').slice(0, 120);
    const device = /Mobile|Android|iPhone/i.test(ua) ? 'Mobile' : 'Desktop';
    serverState.visitors.unshift({
      id: `vis_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      visitorName: String(body.visitor_name || 'LinkPitch Visitor').slice(0, 60),
      query: String(body.search_query || 'Direct').slice(0, 120),
      path: String(body.path || '/').slice(0, 80),
      referrer: String(body.referrer || 'Direct').slice(0, 140),
      device,
      at: new Date().toISOString(),
    });
    if (serverState.visitors.length > 200) {
      serverState.visitors = serverState.visitors.slice(0, 200);
    }
    persistLocalState();
    sendJson(res, 200, { ok: true });
    return;
  }

  // 3. Public Catalog Sync (Creators, Campaigns, Overrides, Settings)
  if (method === 'GET' && pathname === '/api/public/catalog') {
    sendJson(res, 200, {
      ok: true,
      settings: serverState.settings,
      creators: serverState.creators,
      creatorOverrides: serverState.creatorOverrides,
      deletedCreatorIds: serverState.deletedCreatorIds,
      campaigns: serverState.campaigns,
      deletedCampaignIds: serverState.deletedCampaignIds,
    });
    return;
  }

  // 4. Public Creator Media Kit Publish
  if (method === 'POST' && pathname === '/api/public/creators') {
    let body;
    try {
      body = await readJsonBody(req, 1024 * 1024);
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message });
      return;
    }
    const handle = String(body.handle || '')
      .trim()
      .replace(/^@/, '')
      .replace(/[^a-zA-Z0-9._-]/g, '')
      .toLowerCase();
    const name = String(body.name || '').trim();
    if (!handle || !name) {
      sendJson(res, 400, { ok: false, error: 'Creator name and @handle are required.' });
      return;
    }
    const existingIdx = serverState.creators.findIndex(
      (c) => String(c.handle || '').toLowerCase() === handle
    );
    const creatorObj = {
      id: existingIdx >= 0 ? serverState.creators[existingIdx].id : String(body.id || `u_${Date.now()}`),
      name: name.slice(0, 80),
      handle: handle.slice(0, 40),
      isSample: false,
      niche: String(body.niche || 'Fashion & Lifestyle').slice(0, 60),
      city: String(body.city || '').slice(0, 60),
      country: String(body.country || 'India').slice(0, 60),
      bio: String(body.bio || '').slice(0, 280),
      followers: String(body.followers || '10K').slice(0, 24),
      eng: String(body.eng || '5%').slice(0, 20),
      rate: String(body.rate || '₹1,000').slice(0, 32),
      story: String(body.story || '').slice(0, 32),
      yt: String(body.yt || '').slice(0, 32),
      ig: String(body.ig || '').slice(0, 200),
      contact: String(body.contact || '').slice(0, 120),
      photo: String(body.photo || '').slice(0, 500_000),
      plan: ['free', 'pro', 'featured'].includes(body.plan) ? body.plan : 'free',
      verified: Boolean(body.verified),
      gradA: String(body.gradA || '#059669').slice(0, 20),
      gradB: String(body.gradB || '#0f172a').slice(0, 20),
      createdAt: existingIdx >= 0 ? serverState.creators[existingIdx].createdAt : new Date().toISOString(),
    };
    if (existingIdx >= 0) serverState.creators[existingIdx] = creatorObj;
    else serverState.creators.unshift(creatorObj);

    serverState.deletedCreatorIds = serverState.deletedCreatorIds.filter(
      (id) => id !== creatorObj.id && id !== creatorObj.handle
    );
    await persistServerState();
    sendJson(res, 201, { ok: true, creator: creatorObj });
    return;
  }

  // 5. Public Brand Campaign Submission
  if (method === 'POST' && pathname === '/api/public/campaigns') {
    let body;
    try {
      body = await readJsonBody(req, 128 * 1024);
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message });
      return;
    }
    const brand = String(body.brand || '').trim();
    if (!brand) {
      sendJson(res, 400, { ok: false, error: 'Brand name is required.' });
      return;
    }
    const camp = {
      id: String(body.id || `cp_${Date.now()}`),
      brand: brand.slice(0, 80),
      budget: String(body.budget || '').slice(0, 50),
      niche: String(body.niche || 'Tech & AI').slice(0, 60),
      loc: String(body.loc || 'Worldwide').slice(0, 60),
      brief: String(body.brief || '').slice(0, 320),
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    serverState.campaigns.unshift(camp);
    await persistServerState();
    sendJson(res, 201, { ok: true, campaign: camp });
    return;
  }

  // 6. Public Brand Booking Lead Submission
  if (method === 'POST' && pathname === '/api/public/bookings') {
    let body;
    try {
      body = await readJsonBody(req, 128 * 1024);
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message });
      return;
    }
    const booking = {
      id: `bk_${Date.now()}`,
      creator: String(body.creator || '').slice(0, 50),
      brand: String(body.brand || '').slice(0, 80),
      budget: String(body.budget || '').slice(0, 50),
      contact: String(body.contact || '').slice(0, 120),
      msg: String(body.msg || '').slice(0, 320),
      status: 'new', // 'new' | 'contacted' | 'closed'
      at: new Date().toISOString(),
    };
    serverState.bookings.unshift(booking);
    await persistServerState();
    sendJson(res, 201, { ok: true, booking });
    return;
  }

  // 7. Public Payment / UTR Upgrade Submission
  if (method === 'POST' && pathname === '/api/public/payments') {
    let body;
    try {
      body = await readJsonBody(req, 128 * 1024);
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message });
      return;
    }
    const payment = {
      id: `pay_${Date.now()}`,
      handle: String(body.handle || '').replace(/^@/, '').toLowerCase().slice(0, 50),
      plan: body.plan === 'featured' ? 'featured' : 'pro',
      amount: Number(body.amount) || 0,
      method: String(body.method || 'UPI-INR').slice(0, 32),
      ref: String(body.ref || '').slice(0, 64),
      status: body.method === 'DemoPreview' ? 'demo' : 'pending_verification',
      at: new Date().toISOString(),
    };
    serverState.payments.unshift(payment);
    await persistServerState();
    sendJson(res, 201, { ok: true, payment });
    return;
  }

  // 8. Admin Auth: Login
  if (method === 'POST' && pathname === '/api/admin/login') {
    const ip = getClientIp(req);
    const limit = checkLoginLimit(ip);
    if (!limit.allowed) {
      sendJson(res, 429, {
        ok: false,
        error: `Too many failed login attempts. Try again in ${limit.retrySec}s.`,
      });
      return;
    }
    let body;
    try {
      body = await readJsonBody(req, 64 * 1024);
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message });
      return;
    }
    const inputUser = String(body.username || '').trim().toLowerCase();
    const inputPass = String(body.password || '');

    const validUsers = [
      serverState.admin.username.toLowerCase(),
      ...(serverState.admin.aliases || []).map((a) => String(a).toLowerCase()),
    ];
    const userOk = Boolean(inputUser) && validUsers.includes(inputUser);
    const passOk = verifyPassword(inputPass, serverState.admin.salt, serverState.admin.passwordHash);

    if (!userOk || !passOk) {
      recordFailedLogin(ip);
      sendJson(res, 401, { ok: false, error: 'Invalid admin username or password.' });
      return;
    }

    loginAttempts.delete(ip);
    const { token, expiresAt } = issueAdminToken(serverState.admin.username);
    const isSecure = (req.headers['x-forwarded-proto'] || '') === 'https';
    const cookie = `lp_admin_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=43200${
      isSecure ? '; Secure' : ''
    }`;
    sendJson(
      res,
      200,
      { ok: true, username: serverState.admin.username, token, expiresAt },
      { 'Set-Cookie': cookie }
    );
    return;
  }

  // 9. Admin Auth: Session Check
  if (method === 'GET' && pathname === '/api/admin/session') {
    const session = verifyAdminRequest(req);
    if (!session) {
      sendJson(res, 200, { authenticated: false });
      return;
    }
    sendJson(res, 200, {
      authenticated: true,
      username: serverState.admin.username,
      expiresAt: session.exp,
    });
    return;
  }

  // 10. Admin Auth: Logout
  if (method === 'POST' && pathname === '/api/admin/logout') {
    sendJson(
      res,
      200,
      { ok: true },
      { 'Set-Cookie': 'lp_admin_session=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0' }
    );
    return;
  }

  // 11. Admin Auth: Change Username & Password
  if (method === 'POST' && pathname === '/api/admin/change-credentials') {
    const session = verifyAdminRequest(req);
    if (!session) {
      sendJson(res, 401, { ok: false, error: 'Admin authentication required.' });
      return;
    }
    let body;
    try {
      body = await readJsonBody(req, 64 * 1024);
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message });
      return;
    }
    const currentPassword = String(body.currentPassword || '');
    const newUsername = String(body.newUsername || serverState.admin.username).trim();
    const newPassword = String(body.newPassword || '');

    if (!verifyPassword(currentPassword, serverState.admin.salt, serverState.admin.passwordHash)) {
      sendJson(res, 403, { ok: false, error: 'Current admin password is incorrect.' });
      return;
    }
    if (newUsername.length < 3) {
      sendJson(res, 400, { ok: false, error: 'New username must be at least 3 characters.' });
      return;
    }
    if (newPassword.length < 8) {
      sendJson(res, 400, { ok: false, error: 'New password must be at least 8 characters.' });
      return;
    }

    const nextSalt = `lp_${crypto.randomBytes(16).toString('hex')}`;
    const nextHash = crypto.scryptSync(newPassword, nextSalt, 64).toString('hex');
    serverState.admin = {
      username: newUsername,
      aliases: ['puneettakkar293@gmail.com'],
      salt: nextSalt,
      passwordHash: nextHash,
      sessionVersion: (serverState.admin.sessionVersion || 1) + 1,
      updatedAt: new Date().toISOString(),
    };
    await persistServerState();

    const { token, expiresAt } = issueAdminToken(serverState.admin.username);
    const isSecure = (req.headers['x-forwarded-proto'] || '') === 'https';
    const cookie = `lp_admin_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=43200${
      isSecure ? '; Secure' : ''
    }`;
    sendJson(
      res,
      200,
      { ok: true, username: serverState.admin.username, token, expiresAt },
      { 'Set-Cookie': cookie }
    );
    return;
  }

  // 12. Admin Protected Routes below
  const session = verifyAdminRequest(req);
  if (!session) {
    sendJson(res, 401, { ok: false, error: 'Admin authentication required.' });
    return;
  }

  if (method === 'GET' && pathname === '/api/admin/dashboard') {
    sendJson(res, 200, {
      ok: true,
      username: serverState.admin.username,
      settings: serverState.settings,
      creators: serverState.creators,
      creatorOverrides: serverState.creatorOverrides,
      deletedCreatorIds: serverState.deletedCreatorIds,
      campaigns: serverState.campaigns,
      deletedCampaignIds: serverState.deletedCampaignIds,
      bookings: serverState.bookings,
      payments: serverState.payments,
      visitors: serverState.visitors.slice(0, 60),
      totalVisitors: serverState.visitors.length,
    });
    return;
  }

  // Admin: Update Creator Plan / Verification / Delete
  const creatorMatch = pathname.match(/^\/api\/admin\/creators\/([^/]+)$/);
  if (creatorMatch && (method === 'PATCH' || method === 'DELETE')) {
    const key = decodeURIComponent(creatorMatch[1]);
    if (method === 'DELETE') {
      serverState.creators = serverState.creators.filter(
        (c) => c.id !== key && String(c.handle || '').toLowerCase() !== key.toLowerCase()
      );
      if (!serverState.deletedCreatorIds.includes(key)) {
        serverState.deletedCreatorIds.push(key);
      }
      await persistServerState();
      sendJson(res, 200, { ok: true });
      return;
    }

    const body = await readJsonBody(req, 64 * 1024);
    const target = serverState.creators.find(
      (c) => c.id === key || String(c.handle || '').toLowerCase() === key.toLowerCase()
    );
    if (target) {
      if (body.plan && ['free', 'pro', 'featured'].includes(body.plan)) target.plan = body.plan;
      if (typeof body.verified === 'boolean') target.verified = body.verified;
    }
    serverState.creatorOverrides[key] = {
      ...(serverState.creatorOverrides[key] || {}),
      ...(body.plan ? { plan: body.plan } : {}),
      ...(typeof body.verified === 'boolean' ? { verified: body.verified } : {}),
    };
    await persistServerState();
    sendJson(res, 200, { ok: true });
    return;
  }

  // Admin: Delete Campaign
  const campMatch = pathname.match(/^\/api\/admin\/campaigns\/([^/]+)$/);
  if (campMatch && method === 'DELETE') {
    const campId = decodeURIComponent(campMatch[1]);
    serverState.campaigns = serverState.campaigns.filter((c) => c.id !== campId);
    if (!serverState.deletedCampaignIds.includes(campId)) {
      serverState.deletedCampaignIds.push(campId);
    }
    await persistServerState();
    sendJson(res, 200, { ok: true });
    return;
  }

  // Admin: Approve / Reject Payment UTR
  const payMatch = pathname.match(/^\/api\/admin\/payments\/([^/]+)$/);
  if (payMatch && method === 'PATCH') {
    const payId = decodeURIComponent(payMatch[1]);
    const body = await readJsonBody(req, 64 * 1024);
    const pay = serverState.payments.find((p) => p.id === payId);
    if (!pay) {
      sendJson(res, 404, { ok: false, error: 'Payment record not found.' });
      return;
    }
    if (body.status && ['approved', 'rejected', 'pending_verification'].includes(body.status)) {
      pay.status = body.status;
      if (body.status === 'approved' && pay.handle) {
        const cr = serverState.creators.find(
          (c) => String(c.handle || '').toLowerCase() === pay.handle.toLowerCase()
        );
        if (cr) {
          cr.plan = pay.plan;
          cr.verified = true;
        }
        serverState.creatorOverrides[pay.handle.toLowerCase()] = {
          plan: pay.plan,
          verified: true,
        };
      }
    }
    await persistServerState();
    sendJson(res, 200, { ok: true, payment: pay });
    return;
  }

  // Admin: Update Booking Lead Status
  const bookMatch = pathname.match(/^\/api\/admin\/bookings\/([^/]+)$/);
  if (bookMatch && method === 'PATCH') {
    const bkId = decodeURIComponent(bookMatch[1]);
    const body = await readJsonBody(req, 64 * 1024);
    const bk = serverState.bookings.find((b) => b.id === bkId);
    if (!bk) {
      sendJson(res, 404, { ok: false, error: 'Booking record not found.' });
      return;
    }
    if (body.status && ['new', 'contacted', 'closed'].includes(body.status)) {
      bk.status = body.status;
    }
    await persistServerState();
    sendJson(res, 200, { ok: true, booking: bk });
    return;
  }

  // Admin: Update Platform Settings (UPI, Pricing, Support Email)
  if (method === 'PATCH' && pathname === '/api/admin/settings') {
    const body = await readJsonBody(req, 64 * 1024);
    if (typeof body.merchantUpi === 'string' && body.merchantUpi.trim()) {
      serverState.settings.merchantUpi = body.merchantUpi.trim().slice(0, 80);
    }
    if (typeof body.supportEmail === 'string' && body.supportEmail.trim()) {
      serverState.settings.supportEmail = body.supportEmail.trim().slice(0, 100);
    }
    if (Number(body.proPriceInr) > 0) serverState.settings.proPriceInr = Number(body.proPriceInr);
    if (Number(body.featuredPriceInr) > 0) {
      serverState.settings.featuredPriceInr = Number(body.featuredPriceInr);
    }
    if (Number(body.proPriceUsd) > 0) serverState.settings.proPriceUsd = Number(body.proPriceUsd);
    if (Number(body.featuredPriceUsd) > 0) {
      serverState.settings.featuredPriceUsd = Number(body.featuredPriceUsd);
    }
    await persistServerState();
    sendJson(res, 200, { ok: true, settings: serverState.settings });
    return;
  }

  sendJson(res, 404, { ok: false, error: 'API route not found.' });
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const BLOCKED_FILES = new Set([
  'server.mjs',
  'firewall.mjs',
  'package.json',
  'package-lock.json',
  '.gcloudignore',
  '.gitignore',
]);

const server = http.createServer(async (req, res) => {
  if (applyFirewall(req, res)) return;
  try {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

    if (reqUrl.pathname.startsWith('/api/')) {
      await handleApi(req, res, reqUrl.pathname);
      return;
    }

    // Serve index.html cleanly for /admin so direct https://linkpitch-app.cloud.run/admin opens the Admin Panel
    let relPath = decodeURIComponent(reqUrl.pathname).replace(/^\/+/, '');
    if (!relPath || relPath.endsWith('/') || relPath === 'admin') {
      relPath = relPath === 'admin' ? 'index.html' : `${relPath}index.html`;
    }

    const safePath = path.normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, '');
    const baseName = path.basename(safePath);
    if (BLOCKED_FILES.has(safePath) || BLOCKED_FILES.has(baseName) || safePath.startsWith('.')) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const fullPath = path.join(__dirname, safePath);
    if (!fullPath.startsWith(__dirname)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    let data;
    let targetPath = fullPath;
    try {
      const stat = await fs.stat(targetPath);
      if (stat.isDirectory()) {
        targetPath = path.join(targetPath, 'index.html');
      }
      data = await fs.readFile(targetPath);
    } catch {
      try {
        targetPath = path.join(__dirname, '404.html');
        data = await fs.readFile(targetPath);
        res.writeHead(404, {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Content-Type-Options': 'nosniff',
        });
        res.end(data);
        return;
      } catch {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
      }
    }

    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const isAsset = safePath.startsWith('assets/');
    res.writeHead(200, {
      'Content-Type': contentType,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': isAsset ? 'public, max-age=86400' : 'no-cache',
    });
    res.end(data);
  } catch (err) {
    console.error('Server error:', err);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal Server Error');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`LinkPitch server listening on port ${PORT}`);
});
