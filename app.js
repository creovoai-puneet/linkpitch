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
      photo: 'assets/creators/kabirtech.jpg?v=4',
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
      photo: 'assets/creators/elenastyles.jpg?v=4',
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
      photo: 'assets/creators/simranfoodie.jpg?v=4',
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
      photo: 'assets/creators/devonfits.jpg?v=4',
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
      photo: 'assets/creators/ananyaglow.jpg?v=4',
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
      photo: 'assets/creators/rohanmoney.jpg?v=4',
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
      photo: 'assets/creators/arjuncomedy.jpg?v=4',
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
      photo: 'assets/creators/nikhilplays.jpg?v=4',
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

  let state = loadState();
  let currency = state.currency || 'INR';
  let activeTab = 'discover';
  let selectedNiche = 'All';
  let selectedCountry = 'All';
  let verifiedOnly = false;
  let searchQuery = '';
  let builderPhoto = '';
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
          const seedMap = Object.fromEntries(SEED_CREATORS.map((s) => [s.id, s]));
          parsed.creators = parsed.creators.map((c) => (
            seedMap[c.id] && !c.photo ? { ...c, photo: seedMap[c.id].photo } : c
          ));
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

  function badgesHtml(plan) {
    if (plan === 'featured') return '<span class="badge badge-feat">Featured</span><span class="badge badge-pro">Pro</span>';
    if (plan === 'pro') return '<span class="badge badge-pro">Pro ✓</span>';
    return '';
  }

  function avatarHtml(c, cls = 'avatar') {
    if (c.photo) return `<img src="${c.photo}" alt="${esc(c.name)}" class="${cls}" />`;
    return `<div class="${cls}" style="background:linear-gradient(135deg,${c.gradA || '#0f766e'},${c.gradB || '#065f46'})">${esc(initials(c.name))}</div>`;
  }

  function buildMediaKitHtml(c) {
    const footerHtml = c.plan === 'free'
      ? '<div class="kit-viral-foot">Built free with <a href="#builder" data-viral-create>LinkPitch</a> — Create yours in 60s</div>'
      : '';
    return `<div class="kit-hero">
      ${avatarHtml(c, 'kit-avatar')}
      <div style="font-size:19px;font-weight:800;margin-top:4px">${esc(c.name)}</div>
      <div style="font-size:12px;opacity:0.8">@${esc(c.handle)} · ${esc(c.city)}, ${esc(c.country)}</div>
      <div style="display:flex;gap:6px;margin-top:2px">${badgesHtml(c.plan)}<span class="badge" style="background:rgb(255 255 255 / 0.16);color:#fff">${esc(c.niche)}</span></div>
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
            <div class="creator-badges">${badgesHtml(c.plan)}</div>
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
    ['discover', 'builder', 'campaigns', 'pricing'].forEach((t) => {
      $(`panel-${t}`).hidden = t !== tab;
    });
    document.querySelectorAll('.nav-tab').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.tab === tab);
    });
    if (tab === 'discover') renderDiscover();
    if (tab === 'builder') refreshLivePreview();
    if (tab === 'campaigns') renderCampaigns();
    if (tab === 'pricing') updateCalc();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Populate niche selects
  NICHES.filter((n) => n !== 'All').forEach((n) => {
    $('b-niche').insertAdjacentHTML('beforeend', `<option value="${esc(n)}">${esc(n)}</option>`);
    $('c-niche').insertAdjacentHTML('beforeend', `<option value="${esc(n)}">${esc(n)}</option>`);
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
    if (!f) { builderPhoto = ''; refreshLivePreview(); return; }
    const rd = new FileReader();
    rd.onload = (ev) => { builderPhoto = String(ev.target?.result || ''); refreshLivePreview(); };
    rd.readAsDataURL(f);
  });

  $('builder-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const handle = $('b-handle').value.trim().replace(/^@/, '').replace(/[^a-zA-Z0-9._-]/g, '').toLowerCase();
    if (!handle) { toast('Enter a valid @handle.'); return; }
    const plan = document.querySelector('input[name="bplan"]:checked')?.value || 'free';
    const colors = [['#059669', '#0f172a'], ['#0f766e', '#115e59'], ['#b45309', '#92400e'], ['#1d4ed8', '#1e3a8a']];
    const pick = colors[state.creators.length % colors.length];
    const existingIdx = state.creators.findIndex((c) => c.handle.toLowerCase() === handle);
    const creatorObj = {
      id: existingIdx >= 0 ? state.creators[existingIdx].id : `u_${Date.now()}`,
      name: $('b-name').value.trim(),
      handle,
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
      photo: builderPhoto,
      plan,
      gradA: pick[0],
      gradB: pick[1],
    };
    if (existingIdx >= 0) state.creators[existingIdx] = creatorObj;
    else state.creators.unshift(creatorObj);
    saveState();
    renderDiscover();
    openKitModal(creatorObj.id);
    toast(`Published @${handle}! Shareable link ready.`);
  });

  // Campaigns
  $('btn-toggle-camp-form').addEventListener('click', () => { $('campaign-form').hidden = !$('campaign-form').hidden; });
  $('btn-cancel-camp').addEventListener('click', () => { $('campaign-form').hidden = true; });
  $('campaign-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.campaigns.unshift({
      id: `cp_${Date.now()}`,
      brand: $('c-brand').value.trim(),
      budget: $('c-budget').value.trim(),
      niche: $('c-niche').value,
      loc: $('c-loc').value.trim(),
      brief: $('c-brief').value.trim(),
      applied: false,
    });
    saveState();
    e.target.reset();
    $('campaign-form').hidden = true;
    renderCampaigns();
    $('m-campaigns').textContent = state.campaigns.length;
    toast('Brand campaign published!');
  });

  // Payment Checkout Modal (UPI/GPay + Razorpay Hook + Global Card Preview)
  const MERCHANT_UPI = 'takkar.puneet123-2@okicici';
  let activePayPlan = 'pro';

  function openPayModal(plan) {
    activePayPlan = plan;
    const p = PRICING[currency];
    const inrAmt = PRICING.INR[plan];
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
    $('pm-global-btn').textContent = `Activate Demo Preview ($${PRICING.USD[plan]}/mo)`;
    $('pm-utr').value = '';
    $('pay-modal').hidden = false;
  }

  function switchPayTab(tab) {
    document.querySelectorAll('.pay-tab').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.payTab === tab);
    });
    ['upi', 'razorpay', 'global'].forEach((k) => {
      $(`pay-panel-${k}`).hidden = k !== tab;
    });
  }

  function recordPaymentAndSelectPlan(method, ref) {
    if (!Array.isArray(state.payments)) state.payments = [];
    state.payments.push({
      plan: activePayPlan,
      amount: PRICING.INR[activePayPlan],
      method,
      ref,
      at: new Date().toISOString(),
    });
    saveState();
    const r = document.querySelector(`input[name="bplan"][value="${activePayPlan}"]`);
    if (r) r.checked = true;
    $('pay-modal').hidden = true;
    switchTab('builder');
    toast(`${activePayPlan === 'featured' ? 'Featured' : 'Pro'} plan selected (${method})! Publish your Media Kit now.`);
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
      toast('Enter your UPI UTR / Ref ID (or use Demo Preview).');
      return;
    }
    recordPaymentAndSelectPlan('UPI', utr);
  });
  $('pm-rzp-btn')?.addEventListener('click', () => {
    const key = $('pm-rzp-key').value.trim();
    if (!key.startsWith('rzp_live_')) {
      toast('Enter a valid live public key (rzp_live_...) or pay via UPI.');
      return;
    }
    recordPaymentAndSelectPlan('Razorpay', key.slice(0, 14) + '...');
  });
  $('pm-global-btn')?.addEventListener('click', () => {
    recordPaymentAndSelectPlan('DemoPreview', 'PREVIEW');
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
    state.bookings.push({
      creator: activeModalCreator.handle,
      brand: $('bk-brand').value.trim(),
      budget: $('bk-budget').value.trim(),
      contact: $('bk-contact').value.trim(),
      msg: $('bk-msg').value.trim(),
      at: new Date().toISOString(),
    });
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
  $('review-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!Array.isArray(state.reviews)) state.reviews = [];
    state.reviews.push({
      name: $('rv-name').value.trim(),
      text: $('rv-text').value.trim(),
      stars: pickedStars,
      at: new Date().toISOString(),
    });
    saveState();
    e.target.reset();
    pickedStars = 5;
    renderStarPicker();
    renderReviews();
    toast('Thank you for your genuine review!');
  });

  // Initial render + deep link support (#@handle)
  renderNiches();
  updateCurrencyUI();
  renderDiscover();
  renderCampaigns();
  refreshLivePreview();
  renderStarPicker();
  renderReviews();
  if (location.hash.startsWith('#@')) {
    openKitModal(location.hash.slice(2));
  }
})();
