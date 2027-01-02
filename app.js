(() => {
  'use strict';

  const NICHES = [
    'All',
    'Fashion & Lifestyle',
    'Tech & AI',
    'Food & Travel',
    'Fitness & Health',
    'Beauty & Makeup',
    'Finance & Business',
    'Comedy & Entertainment',
    'Gaming',
  ];

  const PRICING = {
    INR: { symbol: '₹', free: 0, pro: 99, featured: 299 },
    USD: { symbol: '$', free: 0, pro: 3, featured: 9 },
  };

  const STORAGE_KEY = 'linkpitch_global_v1';

  const SEED_CREATORS = [
    {
      id: 'c1',
      name: 'Kabir Mehta',
      handle: 'kabirtech',
      isSample: true,
      niche: 'Tech & AI',
      city: 'Bengaluru',
      country: 'India',
      bio: 'Simplifying smartphones, AI apps & daily productivity tools for 80K+ viewers across India.',
      followers: '84K',
      eng: '6.4%',
      rate: '₹3,500',
      story: '₹1,200',
      yt: '₹9,500',
      ig: 'https://instagram.com/',
      contact: 'hello@kabirtech.example',
      plan: 'featured',
      gradA: '#0f766e',
      gradB: '#065f46',
    },
    {
      id: 'c2',
      name: 'Elena Rostova',
      handle: 'elenastyles',
      isSample: true,
      niche: 'Fashion & Lifestyle',
      city: 'Dubai',
      country: 'UAE',
      bio: 'Minimalist fashion lookbooks, modest wear & luxury travel reels. Audience across UAE, UK & India.',
      followers: '112K',
      eng: '5.9%',
      rate: '$120',
      story: '$45',
      yt: '$320',
      ig: 'https://instagram.com/',
      contact: 'brand@elenastyles.example',
      plan: 'featured',
      gradA: '#b45309',
      gradB: '#92400e',
    },
    {
      id: 'c3',
      name: 'Simran Kaur',
      handle: 'simranfoodie',
      isSample: true,
      niche: 'Food & Travel',
      city: 'Ludhiana',
      country: 'India',
      bio: 'Cafe reviews, Punjab street food trails & family weekend trips. High local reach in Ludhiana & Chandigarh.',
      followers: '46K',
      eng: '7.8%',
      rate: '₹1,800',
      story: '₹600',
      yt: '₹4,500',
      ig: 'https://instagram.com/',
      contact: 'simran@foodie.example',
      plan: 'pro',
      gradA: '#be123c',
      gradB: '#881337',
    },
    {
      id: 'c4',
      name: 'Devon Brooks',
      handle: 'devonfits',
      isSample: true,
      niche: 'Fitness & Health',
      city: 'London',
      country: 'UK',
      bio: 'Home workouts, protein meal prep & realistic fitness habits for busy 9-to-5 professionals.',
      followers: '63K',
      eng: '6.1%',
      rate: '$85',
      story: '$30',
      yt: '$210',
      ig: 'https://instagram.com/',
      contact: 'devon@fits.example',
      plan: 'pro',
      gradA: '#1d4ed8',
      gradB: '#1e3a8a',
    },
    {
      id: 'c5',
      name: 'Ananya Verma',
      handle: 'ananyaglow',
      isSample: true,
      niche: 'Beauty & Makeup',
      city: 'Mumbai',
      country: 'India',
      bio: 'Affordable skincare routines, bridal hacks & honest product reviews in Hindi + English.',
      followers: '38K',
      eng: '7.2%',
      rate: '₹1,500',
      story: '₹500',
      yt: '₹4,000',
      ig: 'https://instagram.com/',
      contact: 'ananya@glow.example',
      plan: 'pro',
      gradA: '#a21caf',
      gradB: '#701a75',
    },
    {
      id: 'c6',
      name: 'Rohan Kulkarni',
      handle: 'rohanmoney',
      isSample: true,
      niche: 'Finance & Business',
      city: 'Pune',
      country: 'India',
      bio: 'Breaking down personal finance, SIPs, UPI tips & small business growth in simple language.',
      followers: '29K',
      eng: '5.5%',
      rate: '₹2,200',
      story: '₹800',
      yt: '₹5,500',
      ig: 'https://instagram.com/',
      contact: 'rohan@money.example',
      plan: 'free',
      gradA: '#047857',
      gradB: '#064e3b',
    },
    {
      id: 'c7',
      name: 'Arjun Gill',
      handle: 'arjuncomedy',
      isSample: true,
      niche: 'Comedy & Entertainment',
      city: 'Toronto',
      country: 'Canada',
      bio: 'Relatable desi family skits & viral 30-second reels reaching diaspora audiences globally.',
      followers: '52K',
      eng: '8.3%',
      rate: '$70',
      story: '$25',
      yt: '$180',
      ig: 'https://instagram.com/',
      contact: 'arjun@skits.example',
      plan: 'free',
      gradA: '#0369a1',
      gradB: '#0c4a6e',
    },
    {
      id: 'c8',
      name: 'Nikhil Rao',
      handle: 'nikhilplays',
      isSample: true,
      niche: 'Gaming',
      city: 'Hyderabad',
      country: 'India',
      bio: 'Mobile gaming clips, live tournaments & honest budget phone gaming tests.',
      followers: '19K',
      eng: '9.1%',
      rate: '₹900',
      story: '₹350',
      yt: '₹2,800',
      ig: 'https://instagram.com/',
      contact: 'nikhil@plays.example',
      plan: 'free',
      gradA: '#475569',
      gradB: '#1e293b',
    },
  ];

  const SEED_CAMPAIGNS = [
    {
      id: 'cp1',
      brand: 'CloudNote AI App',
      budget: '$40 / Reel',
      niche: 'Tech & AI',
      loc: 'Worldwide',
      brief: 'Looking for 10 creators (10K–100K) to share a 30-second demo Reel about voice-to-notes study workflow.',
      applied: false,
    },
    {
      id: 'cp2',
      brand: 'Zari Threads Ludhiana',
      budget: '₹2,500 / Reel',
      niche: 'Fashion & Lifestyle',
      loc: 'India (North)',
      brief: 'Winter ethnic wear launch. Need 1 unboxing Reel + 1 Story link from authentic fashion creators.',
      applied: false,
    },
    {
      id: 'cp3',
      brand: 'PureSip Cold Brew',
      budget: '₹1,800 / Reel',
      niche: 'Food & Travel',
      loc: 'Mumbai / Delhi / Pune',
      brief: 'Taste-test Reel featuring our new ready-to-drink cold brew packs. Free product box included.',
      applied: false,
    },
  ];

  const CFG = window.LINKPITCH_CONFIG || {};
  const SUPABASE_URL = (CFG.SUPABASE_URL || '').replace(/\/+$/, '');
  const SUPABASE_KEY = CFG.SUPABASE_ANON_KEY || '';
  const AVATAR_BUCKET = CFG.SUPABASE_AVATAR_BUCKET || 'creator-avatars';
  const CLOUDINARY_CLOUD_NAME = (CFG.CLOUDINARY_CLOUD_NAME || '').trim();
  const CLOUDINARY_UPLOAD_PRESET = (CFG.CLOUDINARY_UPLOAD_PRESET || '').trim();
  const IMGBB_API_KEY = (CFG.IMGBB_API_KEY || '').trim();
  const STORAGE_ORDER = Array.isArray(CFG.STORAGE_ORDER) && CFG.STORAGE_ORDER.length
    ? CFG.STORAGE_ORDER
    : ['supabase', 'cloudinary', 'imgbb'];
  const CLOUD_ENABLED = Boolean(SUPABASE_URL && SUPABASE_KEY);

  function sbAuthHeaders(extra = {}) {
    const h = { apikey: SUPABASE_KEY, ...extra };
    // Legacy anon JWT keys (eyJ...) also use Authorization Bearer; new sb_publishable_ keys only need apikey
    if (SUPABASE_KEY.startsWith('eyJ')) {
      h.Authorization = `Bearer ${SUPABASE_KEY}`;
    }
    return h;
  }

  async function sbFetch(path, options = {}) {
    if (!CLOUD_ENABLED) return null;
    const headers = sbAuthHeaders(options.headers || {});
    const res = await fetch(`${SUPABASE_URL}${path}`, { ...options, headers });
    if (!res.ok) throw new Error(`Supabase ${res.status}`);
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  // Compress uploaded photos to max 512x512 JPEG so free cloud storage holds ~20x more real creators
  function compressAvatar(file, maxSize = 512, quality = 0.82) {
    return new Promise((resolve) => {
      if (!file || !file.type?.startsWith('image/')) { resolve(file); return; }
      const img = new Image();
      const objUrl = URL.createObjectURL(file);
      img.onload = () => {
        try {
          const scale = Math.min(1, maxSize / Math.max(img.width || 1, img.height || 1));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          canvas.toBlob((blob) => {
            URL.revokeObjectURL(objUrl);
            if (!blob) { resolve(file); return; }
            resolve(new File([blob], (file.name || 'avatar').replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' }));
          }, 'image/jpeg', quality);
        } catch {
          URL.revokeObjectURL(objUrl);
          resolve(file);
        }
      };
      img.onerror = () => { URL.revokeObjectURL(objUrl); resolve(file); };
      img.src = objUrl;
    });
  }

  async function uploadToSupabaseStorage(file, handle) {
    if (!CLOUD_ENABLED || !file) return '';
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
    const path = `${handle}-${Date.now()}.${ext || 'jpg'}`;
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${AVATAR_BUCKET}/${path}`, {
      method: 'POST',
      headers: sbAuthHeaders({
        'Content-Type': file.type || 'image/jpeg',
        'x-upsert': 'true',
      }),
      body: file,
    });
    if (!res.ok) return '';
    return `${SUPABASE_URL}/storage/v1/object/public/${AVATAR_BUCKET}/${path}`;
  }

  async function uploadToCloudinary(file) {
    if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET || !file) return '';
    const fd = new FormData();
    fd.append('file', file);
    fd.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    fd.append('folder', 'linkpitch-avatars');
    const res = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(CLOUDINARY_CLOUD_NAME)}/image/upload`, {
      method: 'POST',
      body: fd,
    });
    if (!res.ok) return '';
    const data = await res.json();
    return data?.secure_url || '';
  }

  async function uploadToImgBB(file) {
    if (!IMGBB_API_KEY || !file) return '';
    const fd = new FormData();
    fd.append('image', file);
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(IMGBB_API_KEY)}`, {
      method: 'POST',
      body: fd,
    });
    if (!res.ok) return '';
    const data = await res.json();
    return data?.data?.url || '';
  }

  const STORAGE_PROVIDERS = {
    supabase: uploadToSupabaseStorage,
    cloudinary: uploadToCloudinary,
    imgbb: uploadToImgBB,
  };

  async function uploadAvatarToCloud(file, handle) {
    if (!file) return { url: '', provider: '' };
    const optimized = await compressAvatar(file);
    for (const provider of STORAGE_ORDER) {
      const fn = STORAGE_PROVIDERS[provider];
      if (!fn) continue;
      try {
        const url = await fn(optimized, handle);
        if (url) return { url, provider };
      } catch { /* failover to next cloud provider */ }
    }
    return { url: '', provider: '' };
  }

  function hasAnyCloudStorage() {
    return Boolean(
      CLOUD_ENABLED
      || (CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET)
      || IMGBB_API_KEY
    );
  }

  let state = loadState();
  let currency = state.currency || 'INR';
  let activeTab = 'discover';
  let selectedNiche = 'All';
  let selectedCountry = 'All';
  let verifiedOnly = false;
  let searchQuery = '';
  let builderPhoto = '';
  let builderPhotoFile = null;
  let activeModalCreator = null;
  let deferredInstallPrompt = null;
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.creators) && parsed.creators.length) {
          // Strip removed AI portrait paths so clean monogram initials render cleanly
          parsed.creators = parsed.creators.map((c) => {
            const copy = { ...c };
            if (typeof copy.photo === 'string' && copy.photo.includes('assets/creators/')) {
              delete copy.photo;
            }
            if (/^c[1-8]$/.test(copy.id)) copy.isSample = true;
            return copy;
          });
          return parsed;
        }
      }
    } catch { /* ignore */ }
    return {
      creators: SEED_CREATORS.slice(),
      campaigns: SEED_CAMPAIGNS.slice(),
      bookings: [],
      payments: [],
      currency: 'INR',
    };
  }

  function saveState() {
    try {
      state.currency = currency;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* quota */ }
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, (s) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]
    ));
  }

  function initials(name) {
    return (name || 'LP').trim().split(/\s+/).slice(0, 2).map((p) => p[0] || '').join('').toUpperCase() || 'LP';
  }

  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3000);
  }

  function planRank(plan) {
    return plan === 'featured' ? 3 : plan === 'pro' ? 2 : 1;
  }

  function badgesHtml(plan, isSample = false) {
    let out = '';
    if (plan === 'featured') out += '<span class="badge badge-feat">Featured</span><span class="badge badge-pro">Pro</span>';
    else if (plan === 'pro') out += '<span class="badge badge-pro">Pro ✓</span>';
    if (isSample) out += '<span class="badge badge-sample">Sample</span>';
    return out;
  }

  function avatarHtml(c, cls = 'avatar') {
    if (c.photo) return `<img src="${esc(c.photo)}" alt="${esc(c.name)}" class="${cls}" />`;
    return `<div class="${cls}" style="background:linear-gradient(135deg,${esc(c.gradA || '#0f766e')},${esc(c.gradB || '#065f46')})">${esc(initials(c.name))}</div>`;
  }

  function buildMediaKitHtml(c) {
    const footerHtml = c.plan === 'free'
      ? '<div class="kit-viral-foot">Built free with <a href="#builder" data-viral-create>LinkPitch</a> — Create yours in 60s</div>'
      : '';
    return `<div class="kit-hero">
      ${avatarHtml(c, 'kit-avatar')}
      <div style="font-size:19px;font-weight:800;margin-top:4px">${esc(c.name)}</div>
      <div style="font-size:12px;opacity:0.8">@${esc(c.handle)} · ${esc(c.city)}, ${esc(c.country)}</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:2px">${badgesHtml(c.plan, c.isSample)}<span class="badge" style="background:rgb(255 255 255 / 0.16);color:#fff">${esc(c.niche)}</span></div>
    </div>
    <div class="kit-body">
      <p class="muted small" style="text-align:center">${esc(c.bio)}</p>
      <div class="kit-stats">
        <div><strong>${esc(c.followers)}</strong><span>Followers</span></div>
        <div><strong>${esc(c.eng)}</strong><span>Avg Eng.</span></div>
        <div><strong>${esc(c.rate)}</strong><span>Reel Rate</span></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px">
        <div class="kit-rate-row"><span>Instagram Reel (30–60s)</span><strong>${esc(c.rate)}</strong></div>
        ${c.story ? `<div class="kit-rate-row"><span>Story + Link Sticker</span><strong>${esc(c.story)}</strong></div>` : ''}
        ${c.yt ? `<div class="kit-rate-row"><span>Dedicated YouTube / Post</span><strong>${esc(c.yt)}</strong></div>` : ''}
      </div>
      ${c.ig ? `<a href="${esc(c.ig)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-block btn-sm">Visit Social Profile ↗</a>` : ''}
      ${footerHtml}
    </div>`;
  }

  function refreshLivePreview() {
    const plan = document.querySelector('input[name="bplan"]:checked')?.value || 'free';
    const previewCreator = {
      name: $('b-name').value.trim() || 'Your Name',
      handle: $('b-handle').value.trim().replace(/^@/, '').toLowerCase() || 'yourhandle',
      niche: $('b-niche').value || 'Fashion & Lifestyle',
      city: $('b-city').value.trim() || 'City',
      country: $('b-country').value.trim() || 'Country',
      bio: $('b-bio').value.trim() || 'Tell brands what makes your audience unique.',
      followers: $('b-followers').value.trim() || '10K',
      eng: $('b-eng').value.trim() || '5%',
      rate: $('b-rate').value.trim() || '₹999',
      story: $('b-story').value.trim(),
      yt: $('b-yt').value.trim(),
      ig: $('b-ig').value.trim(),
      photo: builderPhoto,
      plan,
      gradA: '#059669',
      gradB: '#0f172a',
    };
    const wrap = $('live-phone-preview');
    wrap.innerHTML = buildMediaKitHtml(previewCreator);
    const vc = wrap.querySelector('[data-viral-create]');
    if (vc) vc.addEventListener('click', (e) => { e.preventDefault(); switchTab('builder'); });
  }

  function updateCurrencyUI() {
    const p = PRICING[currency];
    $('btn-currency').textContent = currency === 'INR' ? 'INR ₹' : 'USD $';
    document.querySelectorAll('[data-p]').forEach((el) => {
      const k = el.dataset.p;
      el.innerHTML = k === 'free' ? `${p.symbol}0` : `${p.symbol}${p[k]}<span>/mo</span>`;
    });
    document.querySelectorAll('[data-bp]').forEach((el) => {
      const k = el.dataset.bp;
      el.innerHTML = k === 'free' ? `${p.symbol}0 <span>forever</span>` : `${p.symbol}${p[k]} <span>/ month</span>`;
    });
    updateCalc();
  }

  function updateCalc() {
    const p = PRICING[currency];
    const pro = Number($('calc-pro').value);
    const feat = Number($('calc-feat').value);
    $('calc-pro-v').textContent = pro;
    $('calc-feat-v').textContent = feat;
    const mo = pro * p.pro + feat * p.featured;
    $('calc-mo').textContent = `${p.symbol}${mo.toLocaleString('en-IN')} / mo`;
    $('calc-yr').textContent = `${p.symbol}${(mo * 12).toLocaleString('en-IN')} / yr`;
  }

  function renderNiches() {
    const strip = $('category-strip');
    strip.innerHTML = NICHES.map((n) => (
      `<button type="button" class="chip ${n === selectedNiche ? 'is-active' : ''}" data-niche="${esc(n)}">${esc(n)}</button>`
    )).join('');
    strip.querySelectorAll('.chip').forEach((b) => {
      b.addEventListener('click', () => {
        selectedNiche = b.dataset.niche;
        renderNiches();
        renderDiscover();
      });
    });
  }

  function refreshCountries() {
    const countries = Array.from(new Set(state.creators.map((c) => c.country).filter(Boolean))).sort();
    const sel = $('country-filter');
    sel.innerHTML = '<option value="All">All Countries</option>' + countries.map((ct) => (
      `<option value="${esc(ct)}" ${ct === selectedCountry ? 'selected' : ''}>${esc(ct)}</option>`
    )).join('');
  }

  function renderDiscover() {
    refreshCountries();
    const q = searchQuery.trim().toLowerCase();
    const list = state.creators
      .filter((c) => selectedNiche === 'All' || c.niche === selectedNiche)
      .filter((c) => selectedCountry === 'All' || c.country === selectedCountry)
      .filter((c) => !verifiedOnly || c.plan !== 'free')
      .filter((c) => !q || `${c.name} ${c.handle} ${c.niche} ${c.city} ${c.country} ${c.bio}`.toLowerCase().includes(q))
      .sort((a, b) => planRank(b.plan) - planRank(a.plan));

    $('m-creators').textContent = state.creators.length;
    $('m-campaigns').textContent = state.campaigns.length;
    $('results-summary').textContent = `Showing ${list.length} creator${list.length === 1 ? '' : 's'}`;

    const grid = $('creators-grid');
    if (!list.length) {
      grid.innerHTML = '<div class="card" style="grid-column:1/-1;padding:32px;text-align:center"><strong>No creators matched your filter</strong><p class="muted small" style="margin-top:4px">Try another niche or create the first Media Kit in this category!</p></div>';
      return;
    }

    grid.innerHTML = list.map((c) => `
      <article class="creator-card">
        <div class="creator-top" data-open="${esc(c.id)}">
          ${avatarHtml(c)}
          <div style="min-width:0;flex:1">
            <div class="creator-name">${esc(c.name)}</div>
            <div class="creator-handle">@${esc(c.handle)} · ${esc(c.city)}</div>
            <div class="creator-badges">${badgesHtml(c.plan, c.isSample)}</div>
          </div>
        </div>
        <div class="creator-bio">${esc(c.bio)}</div>
        <div class="stat-trio">
          <div><strong>${esc(c.followers)}</strong><span>Followers</span></div>
          <div><strong>${esc(c.eng)}</strong><span>Eng.</span></div>
          <div><strong>${esc(c.rate)}</strong><span>Reel</span></div>
        </div>
        <div class="card-foot">
          <button type="button" class="btn btn-outline btn-sm" data-open="${esc(c.id)}">Media Kit</button>
          <button type="button" class="btn btn-primary btn-sm" data-open="${esc(c.id)}">Book Deal</button>
        </div>
      </article>`).join('');

    grid.querySelectorAll('[data-open]').forEach((el) => {
      el.addEventListener('click', () => openKitModal(el.dataset.open));
    });
  }

  function renderCampaigns() {
    const grid = $('campaigns-grid');
    grid.innerHTML = state.campaigns.map((cp) => `
      <article class="card camp-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <span class="badge badge-pro">${esc(cp.niche)}</span>
          <span class="muted small">${esc(cp.loc)}</span>
        </div>
        <h3 style="margin:0;font-size:16px">${esc(cp.brand)}</h3>
        <div class="camp-budget">${esc(cp.budget)}</div>
        <p class="muted small" style="flex:1">${esc(cp.brief)}</p>
        <button type="button" class="btn ${cp.applied ? 'btn-outline' : 'btn-primary'} btn-block btn-sm" data-apply="${esc(cp.id)}">${cp.applied ? 'Applied ✓' : 'Apply with Media Kit'}</button>
      </article>`).join('');

    grid.querySelectorAll('[data-apply]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cp = state.campaigns.find((x) => x.id === btn.dataset.apply);
        if (!cp) return;
        cp.applied = true;
        saveState();
        renderCampaigns();
        toast(`Applied to ${cp.brand}! (Create your Media Kit so brands can review your rates.)`);
      });
    });
  }

  function openKitModal(idOrHandle) {
    const c = state.creators.find((x) => x.id === idOrHandle || x.handle.toLowerCase() === String(idOrHandle).toLowerCase());
    if (!c) return;
    activeModalCreator = c;
    $('km-title').textContent = `@${c.handle} · Media Kit`;
    $('km-body').innerHTML = `<div class="card" style="overflow:hidden;border-radius:18px">${buildMediaKitHtml(c)}</div>`;
    const vc = $('km-body').querySelector('[data-viral-create]');
    if (vc) vc.addEventListener('click', (e) => { e.preventDefault(); $('kit-modal').hidden = true; switchTab('builder'); });
    $('kit-modal').hidden = false;
    history.replaceState(null, '', `#@${c.handle}`);
  }

  function switchTab(tab) {
    activeTab = tab;
    ['discover', 'builder', 'campaigns', 'pricing', 'viral', 'admin'].forEach((t) => {
      const panel = $(`panel-${t}`);
      if (panel) panel.hidden = t !== tab;
    });
    document.querySelectorAll('.nav-tab').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.tab === tab);
    });
    if (tab === 'discover') renderDiscover();
    if (tab === 'builder') refreshLivePreview();
    if (tab === 'campaigns') renderCampaigns();
    if (tab === 'pricing') updateCalc();
    if (tab === 'viral' && typeof updateViralLab === 'function') updateViralLab();
    if (tab === 'admin' && window.LP_ADMIN && typeof window.LP_ADMIN.onTabOpened === 'function') {
      window.LP_ADMIN.onTabOpened();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Populate niche selects
  NICHES.filter((n) => n !== 'All').forEach((n) => {
    $('b-niche').insertAdjacentHTML('beforeend', `<option value="${esc(n)}">${esc(n)}</option>`);
    $('c-niche').insertAdjacentHTML('beforeend', `<option value="${esc(n)}">${esc(n)}</option>`);
    if ($('v-niche')) $('v-niche').insertAdjacentHTML('beforeend', `<option value="${esc(n)}">${esc(n)}</option>`);
  });

  // Event bindings
  document.querySelectorAll('.nav-tab').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  document.querySelectorAll('[data-go-tab]').forEach((el) => el.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab(el.dataset.goTab);
  }));
  $('btn-top-create').addEventListener('click', () => switchTab('builder'));
  $('hero-create-btn').addEventListener('click', () => switchTab('builder'));
  $('hero-campaigns-btn').addEventListener('click', () => switchTab('campaigns'));

  $('btn-currency').addEventListener('click', () => {
    currency = currency === 'INR' ? 'USD' : 'INR';
    saveState();
    updateCurrencyUI();
    toast(`Switched display currency to ${currency}`);
  });

  $('search-input').addEventListener('input', (e) => { searchQuery = e.target.value; renderDiscover(); });
  $('country-filter').addEventListener('change', (e) => { selectedCountry = e.target.value; renderDiscover(); });
  $('verified-toggle').addEventListener('click', () => {
    verifiedOnly = !verifiedOnly;
    $('verified-toggle').classList.toggle('is-active', verifiedOnly);
    renderDiscover();
  });

  ['b-name', 'b-handle', 'b-niche', 'b-city', 'b-country', 'b-bio', 'b-followers', 'b-eng', 'b-rate', 'b-story', 'b-yt', 'b-ig'].forEach((id) => {
    $(id).addEventListener('input', refreshLivePreview);
  });
  document.querySelectorAll('input[name="bplan"]').forEach((r) => r.addEventListener('change', refreshLivePreview));

  $('b-photo').addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    builderPhotoFile = f || null;
    if (!f) { builderPhoto = ''; refreshLivePreview(); return; }
    const rd = new FileReader();
    rd.onload = (ev) => { builderPhoto = String(ev.target?.result || ''); refreshLivePreview(); };
    rd.readAsDataURL(f);
  });

  $('builder-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const handle = $('b-handle').value.trim().replace(/^@/, '').replace(/[^a-zA-Z0-9._-]/g, '').toLowerCase();
    if (!handle) { toast('Enter a valid @handle.'); return; }
    const plan = document.querySelector('input[name="bplan"]:checked')?.value || 'free';
    const colors = [['#059669', '#0f172a'], ['#0f766e', '#115e59'], ['#b45309', '#92400e'], ['#1d4ed8', '#1e3a8a']];
    const pick = colors[state.creators.length % colors.length];
    const existingIdx = state.creators.findIndex((c) => c.handle.toLowerCase() === handle);
    let finalPhoto = builderPhoto;

    const submitBtn = e.target.querySelector('button[type="submit"]');
    const origBtnText = submitBtn ? submitBtn.textContent : '';
    const useAnyCloud = CLOUD_ENABLED || (Boolean(builderPhotoFile) && hasAnyCloudStorage());
    if (useAnyCloud && submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Publishing to Cloud...';
    }

    let syncedToCloud = false;
    if (builderPhotoFile && hasAnyCloudStorage()) {
      const uploaded = await uploadAvatarToCloud(builderPhotoFile, handle);
      if (uploaded.url) finalPhoto = uploaded.url;
    }

    if (CLOUD_ENABLED) {
      try {
        const inserted = await sbFetch('/rest/v1/creators', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Prefer: 'return=representation',
          },
          body: JSON.stringify({
            name: $('b-name').value.trim(),
            handle,
            photo_url: finalPhoto.startsWith('http') ? finalPhoto : '',
            niche: $('b-niche').value,
            city: $('b-city').value.trim(),
            country: $('b-country').value.trim(),
            bio: $('b-bio').value.trim(),
            followers: $('b-followers').value.trim(),
            eng: $('b-eng').value.trim(),
            rate: $('b-rate').value.trim(),
            story: $('b-story').value.trim(),
            yt: $('b-yt').value.trim(),
            ig: $('b-ig').value.trim(),
            contact: $('b-contact').value.trim(),
            plan,
            grad_a: pick[0],
            grad_b: pick[1],
          }),
        });
        if (Array.isArray(inserted) && inserted[0]) syncedToCloud = true;
      } catch (err) {
        if (String(err?.message || '').includes('409')) {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = origBtnText; }
          toast(`@${handle} is already published! Choose a unique handle.`);
          return;
        }
      }
    }

    if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = origBtnText; }

    const creatorObj = {
      id: existingIdx >= 0 ? state.creators[existingIdx].id : `u_${Date.now()}`,
      name: $('b-name').value.trim(),
      handle,
      isSample: false,
      niche: $('b-niche').value,
      city: $('b-city').value.trim(),
      country: $('b-country').value.trim(),
      bio: $('b-bio').value.trim(),
      followers: $('b-followers').value.trim(),
      eng: $('b-eng').value.trim(),
      rate: $('b-rate').value.trim(),
      story: $('b-story').value.trim(),
      yt: $('b-yt').value.trim(),
      ig: $('b-ig').value.trim(),
      contact: $('b-contact').value.trim(),
      photo: finalPhoto,
      plan,
      gradA: pick[0],
      gradB: pick[1],
    };
    if (existingIdx >= 0) state.creators[existingIdx] = creatorObj;
    else state.creators.unshift(creatorObj);
    fetch('/api/public/creators', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(creatorObj),
    }).catch(() => {});
    builderPhotoFile = null;
    saveState();
    renderDiscover();
    openKitModal(creatorObj.id);
    toast(syncedToCloud ? `Published @${handle} live worldwide!` : `Published @${handle}! Shareable link ready.`);
  });

  // Campaigns
  $('btn-toggle-camp-form').addEventListener('click', () => { $('campaign-form').hidden = !$('campaign-form').hidden; });
  $('btn-cancel-camp').addEventListener('click', () => { $('campaign-form').hidden = true; });
  $('campaign-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const camp = {
      id: `cp_${Date.now()}`,
      brand: $('c-brand').value.trim(),
      budget: $('c-budget').value.trim(),
      niche: $('c-niche').value,
      loc: $('c-loc').value.trim(),
      brief: $('c-brief').value.trim(),
      applied: false,
    };
    state.campaigns.unshift(camp);
    fetch('/api/public/campaigns', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(camp),
    }).catch(() => {});
    if (CLOUD_ENABLED) {
      sbFetch('/rest/v1/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brand: camp.brand,
          budget: camp.budget,
          niche: camp.niche,
          loc: camp.loc,
          brief: camp.brief,
        }),
      }).catch(() => {});
    }
    saveState();
    e.target.reset();
    $('campaign-form').hidden = true;
    renderCampaigns();
    $('m-campaigns').textContent = state.campaigns.length;
    toast('Brand campaign published!');
  });

  // Payment Checkout Modal (India: UPI + Razorpay Link | Worldwide: Card/MoR + PayPal.me)
  const MERCHANT_UPI = CFG.MERCHANT_UPI || 'takkar.puneet123-2@okicici';
  const RAZORPAY_LINKS = {
    pro: (CFG.RAZORPAY_LINK_PRO || '').trim(),
    featured: (CFG.RAZORPAY_LINK_FEATURED || '').trim(),
  };
  const GLOBAL_LINKS = {
    pro: (CFG.GLOBAL_CHECKOUT_PRO || '').trim(),
    featured: (CFG.GLOBAL_CHECKOUT_FEATURED || '').trim(),
  };
  const PAYPAL_ME_HANDLE = (CFG.PAYPAL_ME_HANDLE || '').trim().replace(/^@/, '').replace(/^https?:\/\/(www\.)?paypal\.me\//i, '').replace(/\/+$/, '');
  const IS_PLAY_APP = location.search.includes('client=play') || navigator.userAgent.includes('LinkPitchPlayApp');
  let activePayPlan = 'pro';

  function openPayModal(plan) {
    if (IS_PLAY_APP) {
      toast('Pro & Featured upgrades are coming soon via Google Play Billing. Create your Media Kit free!');
      return;
    }
    activePayPlan = plan;
    const p = PRICING[currency];
    const inrAmt = PRICING.INR[plan];
    const usdAmt = PRICING.USD[plan];
    const displayAmt = `${p.symbol}${p[plan]}`;
    const label = plan === 'featured' ? 'Featured Spotlight' : 'Creator Pro';
    const desc = plan === 'featured'
      ? 'Pro badge + #1 global pin + featured highlight'
      : 'Verified Pro badge + remove LinkPitch branding';

    $('pm-plan-name').textContent = label;
    $('pm-plan-desc').textContent = desc;
    $('pm-amount').textContent = displayAmt;
    $('pm-upi-id').textContent = MERCHANT_UPI;
    $('pm-upi-launch').href = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI)}&pn=${encodeURIComponent('LinkPitch')}&am=${inrAmt}&cu=INR&tn=${encodeURIComponent(`LinkPitch ${label}`)}`;
    $('pm-upi-launch').textContent = `Pay ₹${inrAmt} via GPay / UPI App`;

    // India Razorpay Link (auto-shown once configured)
    const rzpBtn = $('pm-rzp-link');
    if (rzpBtn) {
      if (RAZORPAY_LINKS[plan]) {
        rzpBtn.href = RAZORPAY_LINKS[plan];
        rzpBtn.textContent = RAZORPAY_LINKS[plan].includes('razorpay.me/')
          ? `Pay via Razorpay (Enter ₹${inrAmt} · Cards / UPI)`
          : `Pay ₹${inrAmt} via Razorpay (Cards / UPI)`;
        rzpBtn.hidden = false;
      } else {
        rzpBtn.hidden = true;
      }
    }

    // Worldwide Card / Apple Pay / MoR Checkout Link (falls back to Razorpay.me when configured)
    const gLinkBtn = $('pm-global-link');
    const usingRzpForGlobal = !GLOBAL_LINKS[plan] && !PAYPAL_ME_HANDLE && Boolean(RAZORPAY_LINKS[plan]);
    if (gLinkBtn) {
      if (GLOBAL_LINKS[plan]) {
        gLinkBtn.href = GLOBAL_LINKS[plan];
        gLinkBtn.textContent = `Pay $${usdAmt} Worldwide (Card / Apple Pay)`;
        gLinkBtn.hidden = false;
      } else if (usingRzpForGlobal) {
        gLinkBtn.href = RAZORPAY_LINKS[plan];
        gLinkBtn.textContent = `Pay via Razorpay (Enter ₹${inrAmt} · Comment: ${label})`;
        gLinkBtn.hidden = false;
      } else {
        gLinkBtn.hidden = true;
      }
    }

    // Worldwide PayPal.me Link (auto-shown once configured)
    const ppBtn = $('pm-paypal-link');
    if (ppBtn) {
      if (PAYPAL_ME_HANDLE) {
        ppBtn.href = `https://paypal.me/${encodeURIComponent(PAYPAL_ME_HANDLE)}/${usdAmt}USD`;
        ppBtn.textContent = `Pay $${usdAmt} via PayPal`;
        ppBtn.hidden = false;
      } else {
        ppBtn.hidden = true;
      }
    }

    const hasGlobalLive = Boolean(GLOBAL_LINKS[plan] || PAYPAL_ME_HANDLE || RAZORPAY_LINKS[plan]);
    const gStatus = $('pm-global-status');
    if (gStatus) {
      if (GLOBAL_LINKS[plan] || PAYPAL_ME_HANDLE) {
        gStatus.textContent = `Pay $${usdAmt}/mo securely from any country, then submit your Order / Txn ID below to log it for verification.`;
      } else if (usingRzpForGlobal) {
        gStatus.textContent = `Razorpay checkout is LIVE: enter ₹${inrAmt} (approx. $${usdAmt}) & Comment "${label}". International Visa/Mastercard works when enabled on Razorpay. Then submit your Payment ID below.`;
      } else if (hasGlobalLive) {
        gStatus.textContent = `Pay $${usdAmt}/mo securely, then submit your Order / Txn ID below.`;
      } else {
        gStatus.textContent = 'Global card checkout link is not connected yet. You can preview the Pro features below or switch to India (UPI / ₹).';
      }
    }

    $('pm-global-btn').textContent = `Preview ${label} ($${usdAmt}/mo — Demo)`;
    $('pm-utr').value = '';
    if ($('pm-global-ref')) $('pm-global-ref').value = '';

    // Auto-select India or Worldwide tab based on active currency
    switchPayTab(currency === 'USD' ? 'global' : 'upi');
    $('pay-modal').hidden = false;
  }

  function switchPayTab(tab) {
    document.querySelectorAll('.pay-tab').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.payTab === tab);
    });
    ['upi', 'global'].forEach((k) => {
      const panel = $(`pay-panel-${k}`);
      if (panel) panel.hidden = k !== tab;
    });
  }

  function recordPaymentAndSelectPlan(method, ref, amtOverride) {
    if (!Array.isArray(state.payments)) state.payments = [];
    const currentHandle = ($('b-handle')?.value || '').trim().replace(/^@/, '').toLowerCase();
    const payment = {
      handle: currentHandle,
      plan: activePayPlan,
      amount: typeof amtOverride === 'number' ? amtOverride : PRICING.INR[activePayPlan],
      method,
      ref,
      at: new Date().toISOString(),
    };
    state.payments.push(payment);
    fetch('/api/public/payments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payment),
    }).catch(() => {});
    if (CLOUD_ENABLED) {
      sbFetch('/rest/v1/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan: payment.plan,
          amount: payment.amount,
          method: payment.method,
          ref: payment.ref,
        }),
      }).catch(() => {});
    }
    saveState();
    const r = document.querySelector(`input[name="bplan"][value="${activePayPlan}"]`);
    if (r) r.checked = true;
    $('pay-modal').hidden = true;
    switchTab('builder');
    toast(method === 'DemoPreview'
      ? `${activePayPlan === 'featured' ? 'Featured' : 'Pro'} preview selected! Connect live checkout for paid orders.`
      : `Payment ref saved (${method})! Publish your Media Kit while we verify.`);
  }

  document.querySelectorAll('.pay-tab').forEach((b) => {
    b.addEventListener('click', () => switchPayTab(b.dataset.payTab));
  });
  $('pm-close')?.addEventListener('click', () => { $('pay-modal').hidden = true; });
  $('pay-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'pay-modal') $('pay-modal').hidden = true;
  });
  $('pm-copy-upi')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(MERCHANT_UPI).then(() => toast(`Copied ${MERCHANT_UPI}`)).catch(() => toast(MERCHANT_UPI));
  });
  $('pm-confirm-upi')?.addEventListener('click', () => {
    const utr = $('pm-utr').value.trim();
    if (utr.length < 6) {
      toast('Enter your 12-digit UPI UTR / Razorpay Ref ID.');
      return;
    }
    recordPaymentAndSelectPlan('UPI-INR', utr, PRICING.INR[activePayPlan]);
  });
  $('pm-confirm-global')?.addEventListener('click', () => {
    const ref = $('pm-global-ref')?.value.trim() || '';
    if (ref.length < 6) {
      toast('Enter your PayPal / Order Transaction ID.');
      return;
    }
    recordPaymentAndSelectPlan('Global-USD', ref, PRICING.USD[activePayPlan]);
  });
  $('pm-global-btn')?.addEventListener('click', () => {
    recordPaymentAndSelectPlan('DemoPreview', 'PREVIEW', 0);
  });

  // Pricing CTAs
  document.querySelectorAll('[data-go-plan]').forEach((b) => b.addEventListener('click', () => {
    const target = b.dataset.goPlan;
    if (target === 'free') {
      const r = document.querySelector('input[name="bplan"][value="free"]');
      if (r) r.checked = true;
      switchTab('builder');
      return;
    }
    openPayModal(target);
  }));
  $('calc-pro').addEventListener('input', updateCalc);
  $('calc-feat').addEventListener('input', updateCalc);
  $('btn-export-csv').addEventListener('click', () => {
    const rows = [['Name', 'Handle', 'Niche', 'City', 'Country', 'Followers', 'Engagement', 'ReelRate', 'Plan', 'Contact']];
    state.creators.forEach((c) => rows.push([c.name, c.handle, c.niche, c.city, c.country, c.followers, c.eng, c.rate, c.plan, c.contact]));
    const csv = rows.map((r) => r.map((v) => `"${String(v || '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'linkpitch-creators.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast('Exported linkpitch-creators.csv!');
  });

  // Modal
  $('km-close').addEventListener('click', () => {
    $('kit-modal').hidden = true;
    history.replaceState(null, '', window.location.pathname);
  });
  $('kit-modal').addEventListener('click', (e) => {
    if (e.target.id === 'kit-modal') {
      $('kit-modal').hidden = true;
      history.replaceState(null, '', window.location.pathname);
    }
  });
  $('km-share').addEventListener('click', () => {
    if (!activeModalCreator) return;
    const url = `${window.location.origin}${window.location.pathname}#@${activeModalCreator.handle}`;
    navigator.clipboard?.writeText(url).then(() => toast(`Copied ${url}`)).catch(() => toast(url));
  });
  $('book-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!activeModalCreator) return;
    const booking = {
      creator: activeModalCreator.handle,
      brand: $('bk-brand').value.trim(),
      budget: $('bk-budget').value.trim(),
      contact: $('bk-contact').value.trim(),
      msg: $('bk-msg').value.trim(),
      at: new Date().toISOString(),
    };
    state.bookings.push(booking);
    fetch('/api/public/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking),
    }).catch(() => {});
    if (CLOUD_ENABLED) {
      sbFetch('/rest/v1/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creator_handle: booking.creator,
          brand: booking.brand,
          budget: booking.budget,
          contact: booking.contact,
          msg: booking.msg,
        }),
      }).catch(() => {});
    }
    saveState();
    e.target.reset();
    toast(`Collab request sent for @${activeModalCreator.handle}!`);
  });

  // PWA install prompt + Service Worker
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $('btn-install').hidden = false;
  });
  $('btn-install').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    $('btn-install').hidden = true;
  });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Authentic Star Rating & Feedback (no fake preloaded reviews)
  let pickedStars = 5;
  function renderStarPicker() {
    document.querySelectorAll('#star-picker .star-btn').forEach((b) => {
      b.classList.toggle('is-lit', Number(b.dataset.star) <= pickedStars);
    });
  }
  function renderReviews() {
    const list = Array.isArray(state.reviews) ? state.reviews : [];
    const box = $('reviews-list');
    if (!box) return;
    if (!list.length) {
      box.innerHTML = '<div class="muted small">Be the first real creator or brand to leave a review!</div>';
      return;
    }
    box.innerHTML = list.slice().reverse().slice(0, 5).map((r) => `
      <div class="review-item">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <strong>${esc(r.name)}</strong>
          <span class="review-stars" aria-label="${r.stars} out of 5 stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</span>
        </div>
        <div class="muted small" style="margin-top:3px">${esc(r.text)}</div>
      </div>`).join('');
  }
  document.querySelectorAll('#star-picker .star-btn').forEach((b) => {
    b.addEventListener('click', () => {
      pickedStars = Number(b.dataset.star) || 5;
      renderStarPicker();
    });
  });
  $('review-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!Array.isArray(state.reviews)) state.reviews = [];
    const name = $('rv-name').value.trim();
    const text = $('rv-text').value.trim();
    if (name.length < 2 || text.length < 5) {
      toast('Please enter your name and at least 5 characters for your review.');
      return;
    }
    const btn = e.target.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = 'Posting...'; }
    const rv = {
      name: name.slice(0, 80),
      text: text.slice(0, 1000),
      stars: pickedStars,
      at: new Date().toISOString(),
    };
    try {
      if (CLOUD_ENABLED) {
        await sbFetch('/rest/v1/reviews', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Prefer: 'return=representation',
          },
          body: JSON.stringify({
            name: rv.name,
            text: rv.text,
            stars: rv.stars,
          }),
        });
      }
      state.reviews.push(rv);
      saveState();
      e.target.reset();
      pickedStars = 5;
      renderStarPicker();
      renderReviews();
      toast('Thank you! Your review is live.');
    } catch (err) {
      console.error('Review upload failed:', err);
      toast('Review upload failed — please check your internet and try again.');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Post Review'; }
    }
  });

  async function syncFromCloud() {
    const modeNote = $('results-mode-note');
    if (!CLOUD_ENABLED) {
      if (modeNote) modeNote.textContent = 'Sample showcase profiles · Add yours free!';
      return;
    }
    try {
      const [cloudCreators, cloudCampaigns, cloudReviews] = await Promise.all([
        sbFetch('/rest/v1/creators?order=created_at.desc'),
        sbFetch('/rest/v1/campaigns?order=created_at.desc'),
        sbFetch('/rest/v1/reviews?order=created_at.desc'),
      ]);
      const looksGibberish = (s) => {
        const str = String(s || '').trim().toLowerCase();
        if (!str) return false;
        return /[bcdfghjklmnpqrstvwxyz]{5,}/.test(str);
      };
      const isTestOrSpamCreator = (c) => {
        const hay = `${c.name || ''} ${c.handle || ''} ${c.country || ''} ${c.city || ''} ${c.contact || ''}`.toLowerCase();
        if (/testcreator|glowtest|sobvpv|zuyequ|gjewyu|nenyvg|rwnemu|uowgmi|xebdra|icjjin|nfqhdx|jpbwyw|ajdhde|zoakqd|gzkzof|eoyvjw|bvrtpv|dnlbyu|effzel|tpkmbw/.test(hay)) {
          return true;
        }
        return looksGibberish(c.name) || looksGibberish(c.handle) || looksGibberish(c.city) || looksGibberish(c.country) || looksGibberish(c.rate);
      };
      const cleanCreators = Array.isArray(cloudCreators) ? cloudCreators.filter((c) => !isTestOrSpamCreator(c)) : [];
      if (cleanCreators.length) {
        state.creators = cleanCreators.map((c) => ({
          id: c.id,
          name: c.name,
          handle: c.handle,
          photo: c.photo_url || '',
          isSample: false,
          niche: c.niche,
          city: c.city,
          country: c.country,
          bio: c.bio,
          followers: c.followers,
          eng: c.eng,
          rate: c.rate,
          story: c.story || '',
          yt: c.yt || '',
          ig: c.ig || '',
          contact: c.contact,
          plan: c.plan || 'free',
          gradA: c.grad_a || '#059669',
          gradB: c.grad_b || '#0f172a',
        }));
        if (modeNote) modeNote.textContent = 'Live global creators · Add yours free!';
      } else if (modeNote) {
        modeNote.textContent = 'Cloud live · Sample profiles until first creator joins';
      }
      const cleanCampaigns = Array.isArray(cloudCampaigns)
        ? cloudCampaigns.filter((cp) => !/glowtest|testbrand/i.test(`${cp.brand || ''} ${cp.brief || ''}`) && !looksGibberish(cp.brand))
        : [];
      if (cleanCampaigns.length) {
        state.campaigns = cleanCampaigns.map((cp) => ({
          id: cp.id,
          brand: cp.brand,
          budget: cp.budget,
          niche: cp.niche,
          loc: cp.loc,
          brief: cp.brief,
          applied: false,
        }));
      }
      const cleanReviews = Array.isArray(cloudReviews)
        ? cloudReviews.filter((r) => !/testcreator|glowtest/i.test(`${r.name || ''} ${r.text || ''}`) && !looksGibberish(r.name))
        : [];
      if (cleanReviews.length) {
        state.reviews = cleanReviews.slice().reverse().map((r) => ({
          name: r.name,
          text: r.text,
          stars: Math.max(1, Math.min(5, Number(r.stars) || 5)),
          at: r.created_at,
        }));
      }
      renderDiscover();
      renderCampaigns();
      renderReviews();
      if (location.hash.startsWith('#@')) {
        openKitModal(location.hash.slice(2));
      }
    } catch {
      if (modeNote) modeNote.textContent = 'Sample showcase profiles · Add yours free!';
    }
  }

  function getViralMetrics() {
    const followers = Math.max(500, Number($('v-followers')?.value) || 25000);
    const eng = Math.max(0.5, Math.min(30, Number($('v-eng')?.value) || 4.5));
    const niche = $('v-niche')?.value || 'Tech & SaaS';
    const format = $('v-format')?.value || 'reel';
    const curr = $('v-currency')?.value || 'INR';

    const nicheMult = /Tech|Finance|AI|SaaS|Business/i.test(niche) ? 1.35 : /Beauty|Fashion|Fitness/i.test(niche) ? 1.15 : 1.0;
    const formatMult = format === 'video' ? 2.1 : format === 'reel' ? 1.15 : format === 'short' ? 0.95 : 0.45;
    const engMult = Math.max(0.7, Math.min(2.4, eng / 3.5));

    const baseInr = Math.round((followers / 1000) * 420 * nicheMult * formatMult * engMult);
    const minInr = Math.max(1500, Math.round((baseInr * 0.85) / 500) * 500);
    const maxInr = Math.max(minInr + 1000, Math.round((baseInr * 1.25) / 500) * 500);

    const estViewsMin = Math.round(followers * (0.28 + eng * 0.03));
    const estViewsMax = Math.round(followers * (0.55 + eng * 0.06));
    const avgViews = Math.max(500, Math.round((estViewsMin + estViewsMax) / 2));
    const midInr = Math.round((minInr + maxInr) / 2);
    const cpmInr = Math.round((midInr / avgViews) * 1000);

    const fmtMoney = (inr) => {
      if (curr === 'USD') {
        const usd = Math.max(20, Math.round(inr / 84));
        return `$${usd.toLocaleString('en-US')}`;
      }
      return `₹${inr.toLocaleString('en-IN')}`;
    };

    return {
      followers,
      eng,
      niche,
      format,
      curr,
      rateRangeText: `${fmtMoney(minInr)} – ${fmtMoney(maxInr)}`,
      viewsRangeText: `${estViewsMin.toLocaleString('en-IN')} – ${estViewsMax.toLocaleString('en-IN')}`,
      cpmText: fmtMoney(cpmInr),
    };
  }

  function generateViralPitch() {
    const m = getViralMetrics();
    const typedHandle = ($('v-handle')?.value || '').trim().replace(/^@+/, '');
    const handle = typedHandle ? `@${typedHandle}` : '@yourhandle';
    const brand = ($('v-brand')?.value || '').trim() || 'your brand';
    const channel = $('v-channel')?.value || 'email';
    const formatLabel =
      m.format === 'video' ? 'Dedicated YouTube Video' :
      m.format === 'reel' ? 'IG Reel (30-60s)' :
      m.format === 'short' ? 'YouTube Short' : 'Story + Link Sticker';
    const baseUrl = `${location.origin}${location.pathname.replace(/index\.html$/, '')}`;
    const shareUrl = typedHandle ? `${baseUrl}#@${typedHandle}` : baseUrl;

    let pitch = '';
    if (channel === 'dm') {
      pitch = `Hey ${brand} team! 👋\n\nI'm ${handle} (${m.followers.toLocaleString('en-IN')} followers, ${m.eng}% eng in ${m.niche}). My recent ${formatLabel}s average ${m.viewsRangeText} views.\n\nI have a viral content angle for ${brand} this week — my standard rate is ${m.rateRangeText} (est. CPM ${m.cpmText}).\n\nMedia kit & past metrics: ${shareUrl}\nOpen to a quick test collab?`;
    } else if (channel === 'whatsapp') {
      pitch = `Hi ${brand} Team, ${handle} here (${m.niche} creator · ${m.followers.toLocaleString('en-IN')} followers, ${m.eng}% engagement).\n\nSharing a quick collab idea: 1x ${formatLabel} projecting ${m.viewsRangeText} targeted views at ${m.rateRangeText}.\n\nLive Media Kit & QR: ${shareUrl}\nLet me know if we can lock a slot this week!`;
    } else {
      pitch = `Subject: ${brand} x ${handle} — High-ROI ${formatLabel} Concept (${m.viewsRangeText} Est. Views)\n\nHi ${brand} Partnerships Team,\n\nI create high-retention ${m.niche} content at ${handle} (${m.followers.toLocaleString('en-IN')} followers, ${m.eng}% engagement).\n\nWhy this converts for ${brand}:\n• Deliverable: 1x ${formatLabel} with native product hook + CTA link\n• Projected Reach: ${m.viewsRangeText} organic views\n• Fair Market Rate: ${m.rateRangeText} (Est. CPM: ${m.cpmText})\n\nView my live verified Media Kit here:\n${shareUrl}\n\nHappy to send a 15-second script hook today if you'd like to review!\n\nBest,\n${handle}`;
    }
    if ($('v-pitch-out')) $('v-pitch-out').value = pitch;
  }

  function updateViralQR() {
    const rawHandle = ($('v-handle')?.value || '').trim().replace(/^@+/, '');
    const cleanHandle = rawHandle.replace(/[^a-zA-Z0-9._-]/g, '');
    const baseUrl = `${location.origin}${location.pathname.replace(/index\.html$/, '')}`;
    const shareUrl = cleanHandle ? `${baseUrl}#@${cleanHandle}` : baseUrl;
    if ($('v-share-url')) $('v-share-url').textContent = shareUrl;
    if ($('v-qr-label')) {
      $('v-qr-label').textContent = cleanHandle ? `@${cleanHandle} • LinkPitch` : 'LinkPitch Media Kit';
    }
    const qrImg = $('v-qr-img');
    if (qrImg) {
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(shareUrl)}`;
    }
  }

  function updateViralLab() {
    if (!$('panel-viral')) return;
    const m = getViralMetrics();
    if ($('v-rate-range')) $('v-rate-range').textContent = m.rateRangeText;
    if ($('v-est-views')) $('v-est-views').textContent = m.viewsRangeText;
    if ($('v-est-cpm')) $('v-est-cpm').textContent = m.cpmText;
    updateViralQR();
    generateViralPitch();
  }

  ['v-followers', 'v-eng', 'v-niche', 'v-format', 'v-currency', 'v-handle', 'v-brand', 'v-channel'].forEach((id) => {
    const el = $(id);
    if (el) {
      el.addEventListener('input', updateViralLab);
      el.addEventListener('change', updateViralLab);
    }
  });
  if ($('v-gen-pitch')) $('v-gen-pitch').addEventListener('click', () => {
    generateViralPitch();
    toast('Viral brand pitch generated!');
  });
  if ($('v-copy-pitch')) $('v-copy-pitch').addEventListener('click', async () => {
    const text = $('v-pitch-out')?.value || '';
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      toast('Pitch copied to clipboard!');
    } catch {
      toast('Select and copy pitch text');
    }
  });
  if ($('v-copy-link')) $('v-copy-link').addEventListener('click', async () => {
    const url = $('v-share-url')?.textContent || '';
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      toast('Media Kit link copied!');
    } catch {
      toast('Copy link: ' + url);
    }
  });
  if ($('v-open-kit')) $('v-open-kit').addEventListener('click', () => {
    const rawHandle = ($('v-handle')?.value || '').trim().replace(/^@+/, '');
    if (!rawHandle) {
      toast('Enter your @handle first to preview your Media Kit.');
      return;
    }
    const match = (state.creators || []).find((c) => (c.handle || '').toLowerCase() === rawHandle.toLowerCase());
    if (match) {
      openKitModal(match.handle);
    } else {
      toast(`@${rawHandle} Media Kit not created yet — publish yours free in Create Media Kit!`);
    }
  });

  async function syncServerCatalog() {
    try {
      const res = await fetch('/api/public/catalog');
      if (!res.ok) return;
      const data = await res.json();
      if (!data.ok) return;

      if (data.settings) {
        if (data.settings.proPriceInr) PRICING.INR.pro = Number(data.settings.proPriceInr);
        if (data.settings.featuredPriceInr) PRICING.INR.featured = Number(data.settings.featuredPriceInr);
        updateCurrencyUI();
      }

      const deletedCreators = new Set((data.deletedCreatorIds || []).map((x) => String(x).toLowerCase()));
      const overrides = data.creatorOverrides || {};
      const mergedCreators = [];
      const seenHandles = new Set();

      for (const c of [...(data.creators || []), ...(state.creators || [])]) {
        const h = String(c.handle || '').toLowerCase();
        const id = String(c.id || '').toLowerCase();
        if (!h || deletedCreators.has(h) || deletedCreators.has(id) || seenHandles.has(h)) continue;
        seenHandles.add(h);
        const ov = overrides[c.id] || overrides[h] || {};
        mergedCreators.push({ ...c, ...ov });
      }
      state.creators = mergedCreators;

      const deletedCamps = new Set(data.deletedCampaignIds || []);
      const mergedCamps = [];
      const seenCampIds = new Set();
      for (const cp of [...(data.campaigns || []), ...(state.campaigns || [])]) {
        if (!cp.id || deletedCamps.has(cp.id) || seenCampIds.has(cp.id)) continue;
        seenCampIds.add(cp.id);
        mergedCamps.push(cp);
      }
      state.campaigns = mergedCamps;

      saveState();
      renderDiscover();
      renderCampaigns();
    } catch {
      // Offline fallback to localStorage
    }
  }

  window.LP_APP = {
    getState: () => state,
    switchTab,
    openKitModal,
    syncServerCatalog,
  };

  // Initial render + deep link support (#@handle or /admin)
  renderNiches();
  updateCurrencyUI();
  renderDiscover();
  renderCampaigns();
  refreshLivePreview();
  renderStarPicker();
  renderReviews();
  updateViralLab();
  syncFromCloud();
  syncServerCatalog();
  if (location.pathname.replace(/\/+$/, '') === '/admin' || location.hash === '#admin') {
    switchTab('admin');
  } else if (location.hash.startsWith('#@')) {
    openKitModal(location.hash.slice(2));
  }
})();
