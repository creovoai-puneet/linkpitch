const buckets = new Map();
const WINDOW_MS = 60_000;
const BLOCKED_PATH_RE = /(\.\.|%2e%2e|\.(env|git|hg|svn|htaccess|htpasswd|bak|sql)|wp-login|wp-admin|xmlrpc\.php|phpmyadmin|cgi-bin)/i;
const ATTACK_QUERY_RE = /(<script|javascript:|union\s+select|select\s+.*from|eval\(|document\.cookie|onerror\s*=|onload\s*=)/i;

function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.length) return xff.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

export function applyFirewall(req, res) {
  // Security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('X-XSS-Protection', '1; mode=block');

  const method = (req.method || 'GET').toUpperCase();
  if (method === 'TRACE' || method === 'TRACK') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return true;
  }

  const rawUrl = String(req.url || '/');
  let decoded = rawUrl;
  try { decoded = decodeURIComponent(rawUrl); } catch {}
  if (BLOCKED_PATH_RE.test(decoded) || ATTACK_QUERY_RE.test(decoded)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden by Application Firewall');
    return true;
  }

  // Sliding window per-IP rate limit
  const now = Date.now();
  if (buckets.size > 5000) buckets.clear();
  const isApiOrWrite = method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS' || rawUrl.startsWith('/api/');
  const limit = isApiOrWrite ? 40 : 180;
  const key = `${getClientIp(req)}:${isApiOrWrite ? 'api' : 'web'}`;
  let entry = buckets.get(key);
  if (!entry || now - entry.start > WINDOW_MS) {
    entry = { start: now, count: 1 };
    buckets.set(key, entry);
  } else {
    entry.count += 1;
    if (entry.count > limit) {
      res.writeHead(429, { 'Content-Type': 'text/plain; charset=utf-8', 'Retry-After': '60' });
      res.end('Too Many Requests — Rate Limited by Firewall');
      return true;
    }
  }
  return false;
}
