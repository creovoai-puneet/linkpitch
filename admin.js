(() => {
  'use strict';

  const TOKEN_KEY = 'lp_admin_bearer_v1';
  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, (s) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]
    ));
  }

  function getToken() {
    try {
      return sessionStorage.getItem(TOKEN_KEY) || '';
    } catch {
      return '';
    }
  }

  function setToken(token) {
    try {
      if (token) sessionStorage.setItem(TOKEN_KEY, token);
      else sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      // Ignore storage restrictions
    }
  }

  function authHeaders(extra = {}) {
    const t = getToken();
    return t ? { Authorization: `Bearer ${t}`, ...extra } : { ...extra };
  }

  function showBanner(msg, isErr = false) {
    const box = $('lp-admin-banner');
    if (!box) return;
    box.textContent = msg;
    box.className = `admin-alert ${isErr ? 'is-err' : 'is-ok'}`;
    box.hidden = false;
  }

  function hideBanner() {
    const box = $('lp-admin-banner');
    if (box) box.hidden = true;
  }

  let adminAuthed = false;
  let adminUser = '';
  let activeSubSec = 'creators';
  let latestDash = null;

  function setSubSection(sec) {
    activeSubSec = sec;
    ['creators', 'payments', 'leads', 'visitors', 'security'].forEach((k) => {
      const el = $(`adm-sec-${k}`);
      if (el) el.hidden = k !== sec;
    });
    document.querySelectorAll('.admin-subbtn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.admSec === sec);
    });
  }

  function getCombinedCreators(dash) {
    const appState = window.LP_APP?.getState?.() || { creators: [] };
    const localCreators = Array.isArray(appState.creators) ? appState.creators : [];
    const serverCreators = Array.isArray(dash?.creators) ? dash.creators : [];
    const deleted = new Set((dash?.deletedCreatorIds || []).map((x) => String(x).toLowerCase()));
    const overrides = dash?.creatorOverrides || {};

    const byHandle = new Map();
    for (const c of [...serverCreators, ...localCreators]) {
      const handleKey = String(c.handle || '').toLowerCase();
      const idKey = String(c.id || '').toLowerCase();
      if (!handleKey || deleted.has(handleKey) || deleted.has(idKey)) continue;
      if (!byHandle.has(handleKey)) {
        const ov = overrides[c.id] || overrides[handleKey] || {};
        byHandle.set(handleKey, { ...c, ...ov });
      }
    }
    return Array.from(byHandle.values());
  }

  function getCombinedCampaigns(dash) {
    const appState = window.LP_APP?.getState?.() || { campaigns: [] };
    const localCamps = Array.isArray(appState.campaigns) ? appState.campaigns : [];
    const serverCamps = Array.isArray(dash?.campaigns) ? dash.campaigns : [];
    const deleted = new Set(dash?.deletedCampaignIds || []);
    const byId = new Map();
    for (const cp of [...serverCamps, ...localCamps]) {
      if (!cp.id || deleted.has(cp.id)) continue;
      if (!byId.has(cp.id)) byId.set(cp.id, cp);
    }
    return Array.from(byId.values());
  }

  function fmtDate(iso) {
    if (!iso) return '—';
    try {
      const d = new Date(iso);
      return d.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  }

  function renderAdminDashboard(dash) {
    latestDash = dash;
    const creators = getCombinedCreators(dash);
    const campaigns = getCombinedCampaigns(dash);
    const bookings = Array.isArray(dash.bookings) ? dash.bookings : [];
    const payments = Array.isArray(dash.payments) ? dash.payments : [];
    const visitors = Array.isArray(dash.visitors) ? dash.visitors : [];

    $('lp-admin-who').textContent = dash.username || adminUser || 'puneet_admin';
    $('ak-creators').textContent = creators.length;
    $('ak-pro').textContent = creators.filter((c) => c.plan === 'pro' || c.plan === 'featured').length;
    $('ak-campaigns').textContent = campaigns.length;
    $('ak-bookings').textContent = bookings.length;
    $('ak-payments').textContent = payments.length;
    $('ak-visitors').textContent = dash.totalVisitors ?? visitors.length;

    // 1. Creators table
    const cTbody = $('adm-creators-tbody');
    if (cTbody) {
      cTbody.innerHTML = creators.length
        ? creators.map((c) => {
            const pillCls = c.plan === 'featured' ? 'is-amber' : c.plan === 'pro' ? 'is-green' : '';
            return `<tr>
              <td>
                <strong>${esc(c.name)}</strong>
                <div class="muted small">@${esc(c.handle)} ${c.isSample ? '· (Seed)' : ''}</div>
              </td>
              <td>${esc(c.niche)}<div class="muted small">${esc(c.city)}, ${esc(c.country)}</div></td>
              <td><strong>${esc(c.followers)}</strong> · ${esc(c.eng)}<div class="muted small">Reel: ${esc(c.rate)}</div></td>
              <td><span class="admin-pill ${pillCls}">${esc(c.plan || 'free')}</span></td>
              <td>
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                  <select data-adm-plan="${esc(c.handle)}" class="input" style="width:auto;padding:5px 8px;font-size:12px">
                    <option value="free" ${c.plan === 'free' ? 'selected' : ''}>Free</option>
                    <option value="pro" ${c.plan === 'pro' ? 'selected' : ''}>Pro ✓</option>
                    <option value="featured" ${c.plan === 'featured' ? 'selected' : ''}>Featured ★</option>
                  </select>
                  <button type="button" class="btn btn-outline btn-sm" data-adm-preview="${esc(c.handle)}">View Kit</button>
                  <button type="button" class="btn-danger-sm" data-adm-del-creator="${esc(c.id || c.handle)}">Delete</button>
                </div>
              </td>
            </tr>`;
          }).join('')
        : '<tr><td colspan="5" class="muted">No creators found.</td></tr>';

      cTbody.querySelectorAll('[data-adm-plan]').forEach((sel) => {
        sel.addEventListener('change', async () => {
          const handle = sel.dataset.admPlan;
          const plan = sel.value;
          const res = await fetch(`/api/admin/creators/${encodeURIComponent(handle)}`, {
            method: 'PATCH',
            headers: authHeaders({ 'Content-Type': 'application/json' }),
            credentials: 'same-origin',
            body: JSON.stringify({ plan, verified: plan !== 'free' }),
          });
          if (res.ok) {
            window.LP_APP?.syncServerCatalog?.();
            showBanner(`Updated @${handle} plan to ${plan.toUpperCase()}.`);
            loadDashboard();
          }
        });
      });

      cTbody.querySelectorAll('[data-adm-preview]').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.LP_APP?.openKitModal?.(btn.dataset.admPreview);
        });
      });

      cTbody.querySelectorAll('[data-adm-del-creator]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const key = btn.dataset.admDelCreator;
          const res = await fetch(`/api/admin/creators/${encodeURIComponent(key)}`, {
            method: 'DELETE',
            headers: authHeaders(),
            credentials: 'same-origin',
          });
          if (res.ok) {
            window.LP_APP?.syncServerCatalog?.();
            showBanner(`Removed creator (${key}).`);
            loadDashboard();
          }
        });
      });
    }

    // 2. Payments table
    const pTbody = $('adm-payments-tbody');
    if (pTbody) {
      pTbody.innerHTML = payments.length
        ? payments.map((p) => {
            const stCls = p.status === 'approved' ? 'is-green' : p.status === 'rejected' ? 'is-red' : 'is-amber';
            return `<tr>
              <td class="muted small">${esc(fmtDate(p.at))}</td>
              <td><strong>${p.handle ? '@' + esc(p.handle) : 'Unassigned'}</strong></td>
              <td><strong>${esc(String(p.plan || '').toUpperCase())}</strong> · ${esc(p.amount)}</td>
              <td>${esc(p.method)}<div class="muted small">Ref: <strong>${esc(p.ref)}</strong></div></td>
              <td><span class="admin-pill ${stCls}">${esc(p.status)}</span></td>
              <td>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button type="button" class="btn btn-primary btn-sm" data-adm-pay="${esc(p.id)}" data-st="approved">Approve</button>
                  <button type="button" class="btn-danger-sm" data-adm-pay="${esc(p.id)}" data-st="rejected">Reject</button>
                </div>
              </td>
            </tr>`;
          }).join('')
        : '<tr><td colspan="6" class="muted">No payment UTR submissions yet. When creators submit UPI UTR or PayPal refs, they appear here for 1-click verification.</td></tr>';

      pTbody.querySelectorAll('[data-adm-pay]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.dataset.admPay;
          const status = btn.dataset.st;
          const res = await fetch(`/api/admin/payments/${encodeURIComponent(id)}`, {
            method: 'PATCH',
            headers: authHeaders({ 'Content-Type': 'application/json' }),
            credentials: 'same-origin',
            body: JSON.stringify({ status }),
          });
          if (res.ok) {
            window.LP_APP?.syncServerCatalog?.();
            showBanner(`Payment ${status.toUpperCase()}!`);
            loadDashboard();
          }
        });
      });
    }

    // 3. Bookings & Campaigns tables
    const bTbody = $('adm-bookings-tbody');
    if (bTbody) {
      bTbody.innerHTML = bookings.length
        ? bookings.map((b) => {
            const stCls = b.status === 'closed' ? 'is-green' : b.status === 'contacted' ? 'is-amber' : '';
            return `<tr>
              <td class="muted small">${esc(fmtDate(b.at))}</td>
              <td><strong>@${esc(b.creator)}</strong></td>
              <td><strong>${esc(b.brand)}</strong><div class="muted small">${esc(b.budget)}</div></td>
              <td><strong>${esc(b.contact)}</strong><div class="muted small">${esc(b.msg)}</div></td>
              <td><span class="admin-pill ${stCls}">${esc(b.status || 'new')}</span></td>
              <td>
                <select data-adm-bk="${esc(b.id)}" class="input" style="width:auto;padding:5px 8px;font-size:12px">
                  <option value="new" ${b.status === 'new' ? 'selected' : ''}>New</option>
                  <option value="contacted" ${b.status === 'contacted' ? 'selected' : ''}>Contacted</option>
                  <option value="closed" ${b.status === 'closed' ? 'selected' : ''}>Closed ✓</option>
                </select>
              </td>
            </tr>`;
          }).join('')
        : '<tr><td colspan="6" class="muted">No brand booking enquiries submitted yet.</td></tr>';

      bTbody.querySelectorAll('[data-adm-bk]').forEach((sel) => {
        sel.addEventListener('change', async () => {
          const id = sel.dataset.admBk;
          const res = await fetch(`/api/admin/bookings/${encodeURIComponent(id)}`, {
            method: 'PATCH',
            headers: authHeaders({ 'Content-Type': 'application/json' }),
            credentials: 'same-origin',
            body: JSON.stringify({ status: sel.value }),
          });
          if (res.ok) {
            showBanner('Updated brand enquiry status.');
            loadDashboard();
          }
        });
      });
    }

    const cpTbody = $('adm-campaigns-tbody');
    if (cpTbody) {
      cpTbody.innerHTML = campaigns.length
        ? campaigns.map((cp) => `<tr>
            <td><strong>${esc(cp.brand)}</strong></td>
            <td>${esc(cp.niche)} · ${esc(cp.loc)}</td>
            <td><strong>${esc(cp.budget)}</strong></td>
            <td class="muted small">${esc(cp.brief)}</td>
            <td><button type="button" class="btn-danger-sm" data-adm-del-camp="${esc(cp.id)}">Remove</button></td>
          </tr>`).join('')
        : '<tr><td colspan="5" class="muted">No active brand campaigns.</td></tr>';

      cpTbody.querySelectorAll('[data-adm-del-camp]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.dataset.admDelCamp;
          const res = await fetch(`/api/admin/campaigns/${encodeURIComponent(id)}`, {
            method: 'DELETE',
            headers: authHeaders(),
            credentials: 'same-origin',
          });
          if (res.ok) {
            window.LP_APP?.syncServerCatalog?.();
            showBanner('Removed brand campaign.');
            loadDashboard();
          }
        });
      });
    }

    // 4. Visitors table
    const vTbody = $('adm-visitors-tbody');
    if (vTbody) {
      vTbody.innerHTML = visitors.length
        ? visitors.map((v) => `<tr>
            <td class="muted small">${esc(fmtDate(v.at))}</td>
            <td><strong>${esc(v.visitorName)}</strong></td>
            <td><span class="admin-pill">${esc(v.device)}</span></td>
            <td>${esc(v.path)} · <span class="muted small">${esc(v.query)}</span></td>
            <td class="muted small">${esc(v.referrer)}</td>
          </tr>`).join('')
        : '<tr><td colspan="5" class="muted">No visitor sessions logged yet.</td></tr>';
    }

    // 5. Populate settings fields
    if (dash.settings) {
      if ($('adm-set-upi')) $('adm-set-upi').value = dash.settings.merchantUpi || 'takkar.puneet123-2@okicici';
      if ($('adm-set-email')) $('adm-set-email').value = dash.settings.supportEmail || 'puneettakkar293@gmail.com';
      if ($('adm-set-pro-inr')) $('adm-set-pro-inr').value = dash.settings.proPriceInr || 99;
      if ($('adm-set-feat-inr')) $('adm-set-feat-inr').value = dash.settings.featuredPriceInr || 299;
    }
    if ($('adm-new-user')) $('adm-new-user').value = dash.username || adminUser || 'puneet_admin';
  }

  function updateViewMode() {
    const loginBox = $('lp-admin-login-box');
    const dashBox = $('lp-admin-dash-box');
    if (loginBox) loginBox.hidden = adminAuthed;
    if (dashBox) dashBox.hidden = !adminAuthed;
  }

  async function loadDashboard() {
    try {
      const res = await fetch('/api/admin/dashboard', {
        headers: authHeaders(),
        credentials: 'same-origin',
      });
      if (res.status === 401) {
        adminAuthed = false;
        setToken('');
        updateViewMode();
        return;
      }
      const data = await res.json();
      if (res.ok && data.ok) {
        adminAuthed = true;
        adminUser = data.username || adminUser;
        updateViewMode();
        renderAdminDashboard(data);
      }
    } catch {
      showBanner('Could not load Admin Dashboard data.', true);
    }
  }

  async function checkSession() {
    try {
      const res = await fetch('/api/admin/session', {
        headers: authHeaders(),
        credentials: 'same-origin',
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.authenticated) {
        adminAuthed = true;
        adminUser = data.username || 'puneet_admin';
        updateViewMode();
        await loadDashboard();
      } else {
        adminAuthed = false;
        updateViewMode();
      }
    } catch {
      adminAuthed = false;
      updateViewMode();
    }
  }

  // Event listeners
  $('lp-admin-toggle-pass')?.addEventListener('click', () => {
    const inp = $('lp-admin-pass');
    const btn = $('lp-admin-toggle-pass');
    if (!inp || !btn) return;
    const nextType = inp.type === 'password' ? 'text' : 'password';
    inp.type = nextType;
    btn.textContent = nextType === 'password' ? 'Show' : 'Hide';
  });

  $('lp-admin-login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = $('lp-admin-err');
    const btn = $('lp-admin-submit');
    if (errEl) errEl.hidden = true;
    const username = ($('lp-admin-user')?.value || '').trim();
    const password = $('lp-admin-pass')?.value || '';
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Authenticating...';
    }
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (errEl) {
          errEl.textContent = data.error || 'Invalid admin username or password.';
          errEl.hidden = false;
        }
        return;
      }
      if (data.token) setToken(data.token);
      adminAuthed = true;
      adminUser = data.username || username;
      if ($('lp-admin-pass')) $('lp-admin-pass').value = '';
      updateViewMode();
      showBanner(`Signed in as Administrator (${adminUser}).`);
      await loadDashboard();
    } catch {
      if (errEl) {
        errEl.textContent = 'Network error connecting to LinkPitch Admin Server.';
        errEl.hidden = false;
      }
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Sign In to Admin Panel';
      }
    }
  });

  $('lp-admin-logout')?.addEventListener('click', async () => {
    setToken('');
    adminAuthed = false;
    adminUser = '';
    hideBanner();
    updateViewMode();
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' });
    } catch {
      // Ignore logout network error
    }
  });

  $('lp-admin-refresh')?.addEventListener('click', () => {
    hideBanner();
    loadDashboard();
  });

  $('lp-admin-export')?.addEventListener('click', () => {
    if (!latestDash) return;
    const creators = getCombinedCreators(latestDash);
    const rows = [['Type', 'Handle/Brand', 'Name/Budget', 'Plan/Status', 'Contact/Details']];
    creators.forEach((c) => rows.push(['Creator', `@${c.handle}`, c.name, c.plan, `${c.niche} | ${c.rate} | ${c.contact || ''}`]));
    (latestDash.bookings || []).forEach((b) => rows.push(['BookingLead', b.brand, b.budget, b.status, `@${b.creator} | ${b.contact} | ${b.msg}`]));
    (latestDash.payments || []).forEach((p) => rows.push(['Payment', `@${p.handle}`, `${p.plan} (${p.amount})`, p.status, `${p.method} | ${p.ref}`]));
    const csv = rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'linkpitch-admin-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  });

  document.querySelectorAll('.admin-subbtn').forEach((btn) => {
    btn.addEventListener('click', () => setSubSection(btn.dataset.admSec));
  });

  $('adm-settings-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      merchantUpi: $('adm-set-upi')?.value.trim(),
      supportEmail: $('adm-set-email')?.value.trim(),
      proPriceInr: Number($('adm-set-pro-inr')?.value) || 99,
      featuredPriceInr: Number($('adm-set-feat-inr')?.value) || 299,
    };
    const res = await fetch('/api/admin/settings', {
      method: 'PATCH',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      credentials: 'same-origin',
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      window.LP_APP?.syncServerCatalog?.();
      showBanner('Saved LinkPitch checkout & pricing settings.');
    } else {
      showBanner(data.error || 'Failed saving settings.', true);
    }
  });

  $('adm-cred-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const currentPassword = $('adm-curr-pass')?.value || '';
    const newUsername = ($('adm-new-user')?.value || '').trim();
    const newPassword = $('adm-new-pass')?.value || '';
    const res = await fetch('/api/admin/change-credentials', {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      credentials: 'same-origin',
      body: JSON.stringify({ currentPassword, newUsername, newPassword }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      if (data.token) setToken(data.token);
      adminUser = data.username || newUsername;
      if ($('adm-curr-pass')) $('adm-curr-pass').value = '';
      if ($('adm-new-pass')) $('adm-new-pass').value = '';
      if ($('lp-admin-who')) $('lp-admin-who').textContent = adminUser;
      showBanner(`Admin credentials updated! Active username: ${adminUser}`);
    } else {
      showBanner(data.error || 'Could not update credentials.', true);
    }
  });

  window.LP_ADMIN = {
    onTabOpened() {
      checkSession();
    },
  };

  if (location.pathname.replace(/\/+$/, '') === '/admin' || location.hash === '#admin') {
    window.LP_APP?.switchTab?.('admin');
  }
})();
