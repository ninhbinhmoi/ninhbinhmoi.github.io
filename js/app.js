/* Ninh Bình place-branding prototype — app shell, router, and page renders.
   Vanilla JS, hash-based routing.
   Top-level routes: #home #experience #live #work-invest #stories
   Detail routes:    #restaurant/<id> #stay/<id> #attraction/<id>
   Booking routes:   #book-table/<id?> #book-stay/<id?> #book-ticket/<id?> */

const ROUTES = ['home','experience','live','work-invest','stories'];
const DETAIL_ROUTES = ['restaurant','stay','attraction'];
const BOOK_ROUTES = ['book-table','book-stay','book-ticket'];
const HERITAGE_ROUTES = ['heritage','heritage-journey','heritage-passport','heritage-map'];
const SERVICE_ROUTES = ['transport'];

let expFilter = 'all';
let expCategory = 'all';
let expQuery = '';

function parseHash(){
  const raw = (location.hash || '#home').slice(1);
  const parts = raw.split('/');
  return { route: parts[0] || 'home', id: parts[1] ? decodeURIComponent(parts[1]) : null };
}
function currentRoute(){
  const { route } = parseHash();
  if (ROUTES.includes(route)) return route;
  if (DETAIL_ROUTES.includes(route) || BOOK_ROUTES.includes(route) || HERITAGE_ROUTES.includes(route) || SERVICE_ROUTES.includes(route)) return 'experience';
  return 'home';
}

function emblemSvg(){ return EMBLEM_SVG || ''; }

function renderTopbar(){
  const route = currentRoute();
  const nav = t('nav');
  const links = ROUTES.map(r => {
    const key = r === 'work-invest' ? 'work' : r;
    const label = nav[key] || key;
    return `<a href="#${r}" class="${route===r?'active':''}" data-route="${r}">${label}</a>`;
  }).join('');
  const langs = ['vi','en','zh'].map(l => `<button data-lang="${l}" class="${CURRENT_LANG===l?'active':''}">${l.toUpperCase()}</button>`).join('');
  return `
  <div class="topbar">
    <div class="topbar-inner">
      <a href="#home" class="brand">
        <span class="emblem">${emblemSvg()}</span>
        <span class="wordmark">NINH BÌNH<small>${t('home.kicker')}</small></span>
      </a>
      <nav class="navlinks" id="navlinks">${links}</nav>
      <div class="langswitch" id="langswitch">${langs}</div>
    </div>
  </div>`;
}

function renderFooter(){
  const nav = t('nav');
  const navLinks = ROUTES.map(r=>{
    const key = r==='work-invest' ? 'work' : r;
    return `<a href="#${r}">${nav[key]}</a>`;
  }).join('');
  const social = ['facebook','youtube','instagram'].map(s=>`<a href="#" class="social-ico" aria-label="${s}" onclick="return false">${ICONS[s]||ICONS.compass}</a>`).join('');
  const credits = PHOTO_CREDITS.map(c=>`${c.title}${c.author?' — '+c.author:''} (${c.license}, ${c.source})`).join(' · ');
  return `<footer><div class="shell footer-grid">
    <div class="footer-col footer-brand">
      <span class="emblem" style="width:34px;height:34px;display:inline-flex">${emblemSvg()}</span>
      <div class="wordmark" style="margin-top:10px">NINH BÌNH</div>
      <p class="muted" style="margin-top:8px;max-width:260px">${t('footer.rights')}</p>
    </div>
    <div class="footer-col">
      <h5>${t('footer.navTitle')}</h5>
      <div class="footer-links">${navLinks}</div>
    </div>
    <div class="footer-col">
      <h5>${t('footer.contactTitle')}</h5>
      <p class="muted">ninhbinhmoi.vn<br>hello@ninhbinh-project.example<br>+84 (0) 229 000 000</p>
      <p class="note illustrative">${t('footer.contactNote')}</p>
    </div>
    <div class="footer-col">
      <h5>${t('footer.socialTitle')}</h5>
      <div class="social-row">${social}</div>
      <h5 style="margin-top:18px">${t('footer.infoTitle')}</h5>
      <div class="footer-links">
        <a href="#home">${t('footer.infoAbout')}</a>
        <a href="#experience">${t('footer.infoMethod')}</a>
      </div>
    </div>
  </div>
  <div class="shell footer-bottom">
    <div class="muted">${t('footer.lang')}: ${t('langName')}</div>
    <div class="langswitch" id="langswitch-footer">${['vi','en','zh'].map(l => `<button data-lang="${l}" class="${CURRENT_LANG===l?'active':''}">${l.toUpperCase()}</button>`).join('')}</div>
  </div>
  <div class="shell footer-credits">${t('footer.infoCredits')}: ${credits}</div>
  </footer>`;
}

/* ---------------- HOME ---------------- */
function renderHome(){
  const stats = PROVINCE_STATS;
  const bySub = id => ATTRACTIONS.find(x=>x.id===id);
  const byResto = id => RESTAURANTS.find(x=>x.id===id);
  const byStay = id => STAYS.find(x=>x.id===id);
  const byEnt = id => ENTERTAINMENT.find(x=>x.id===id);
  const featured = [
    { kind:'attraction', item: bySub('trang-an') },
    { kind:'attraction', item: bySub('tam-coc') },
    { kind:'resto', item: byResto('thang-long') },
    { kind:'stay', item: byStay('emeralda-tamcoc') },
    { kind:'ent', item: byEnt('boat-rowing') },
    { kind:'attraction', item: bySub('bai-dinh') },
  ];
  const featuredCards = featured.map(f => f.kind==='attraction' ? attractionCard(f.item)
    : f.kind==='resto' ? restaurantCard(f.item)
    : f.kind==='stay' ? stayCard(f.item)
    : entertainmentCard(f.item)).join('');

  return `
  <section class="hero hero-photo" style="background-image:linear-gradient(180deg, rgba(28,62,82,.35), rgba(28,62,82,.82)), url('assets/photos/hero-tamcoc-boats.jpg')">
    <div class="shell hero-photo-inner">
      <div class="kicker kicker-onphoto">${t('home.kicker')}</div>
      <h1 class="hero-h1">${t('home.h1')}</h1>
      <p class="lead lead-onphoto">${t('home.sub')}</p>
      <div class="hero-ctas">
        <a href="#experience" class="btn btn-primary">${icon('compass')} ${t('home.ctaExplore')}</a>
        <a href="#work-invest" class="btn btn-secondary-onphoto">${icon('growth')} ${t('home.ctaInvest')}</a>
      </div>
    </div>
  </section>

  <section class="section"><div class="shell">
    <div class="section-head"><h2>${t('home.personaTitle')}</h2></div>
    <div class="grid grid-3">
      <a href="#experience" class="persona-card persona-1"><span class="icon" style="display:inline-flex">${ICONS.compass}</span><h3>${t('home.p1t')}</h3><p class="muted">${t('home.p1d')}</p></a>
      <a href="#live" class="persona-card persona-2"><span class="icon" style="display:inline-flex">${ICONS.home}</span><h3>${t('home.p2t')}</h3><p class="muted">${t('home.p2d')}</p></a>
      <a href="#work-invest" class="persona-card persona-3"><span class="icon" style="display:inline-flex">${ICONS.growth}</span><h3>${t('home.p3t')}</h3><p class="muted">${t('home.p3d')}</p></a>
    </div>
  </div></section>

  <section class="section" style="padding-top:0"><div class="shell">
    <div class="section-head"><h2>${t('home.qbTitle')}</h2><p class="muted">${t('home.qbSub')}</p></div>
    <div class="grid grid-4">
      <div class="qb-card">
        <div class="qb-art qb-art-1">${icon('fork')}</div>
        <h3>${t('home.qbTableT')}</h3><p class="muted">${t('home.qbTableD')}</p>
        <a class="btn btn-primary" href="#experience/food">${t('home.qbTableC')}</a>
      </div>
      <div class="qb-card">
        <div class="qb-art qb-art-2">${icon('bed')}</div>
        <h3>${t('home.qbStayT')}</h3><p class="muted">${t('home.qbStayD')}</p>
        <a class="btn btn-primary" href="#experience/stay">${t('home.qbStayC')}</a>
      </div>
      <div class="qb-card">
        <div class="qb-art qb-art-3">${icon('ticket')}</div>
        <h3>${t('home.qbTicketT')}</h3><p class="muted">${t('home.qbTicketD')}</p>
        <a class="btn btn-primary" href="#experience/attraction">${t('home.qbTicketC')}</a>
      </div>
      <div class="qb-card">
        <div class="qb-art qb-art-4">${icon('compass')}</div>
        <h3>${t('home.qbTransportT')}</h3><p class="muted">${t('home.qbTransportD')}</p>
        <a class="btn btn-primary" href="#transport">${t('home.qbTransportC')}</a>
      </div>
    </div>
  </div></section>

  <section class="section"><div class="shell">
    <div class="stat-strip">
      <div class="kicker" style="color:var(--color-gold)">${t('home.kicker')}</div>
      <h2>${t('home.statsTitle')}</h2>
      <div class="stat-grid">
        <div><div class="stat-num">${stats.areaKm2.toLocaleString()} km²</div><div class="stat-label">${t('home.s1')}</div></div>
        <div><div class="stat-num">${(stats.population/1e6).toFixed(2)}M</div><div class="stat-label">${t('home.s2')}</div></div>
        <div><div class="stat-num">${stats.wards+stats.communes}</div><div class="stat-label">${t('home.s3')}</div></div>
        <div><div class="stat-num">${stats.investmentH1_2025_USD}</div><div class="stat-label">${t('home.s4')}</div></div>
      </div>
      <div class="stat-note">${t('home.statNote')}</div>
    </div>
  </div></section>

  <section class="section"><div class="shell">
    <div class="section-head"><div class="kicker">${t('exp.kicker')}</div><h2>${t('home.featuredTitle')}</h2><p class="muted">${t('home.featuredSub')}</p></div>
    <div class="grid grid-3">${featuredCards}</div>
    <div style="margin-top:18px"><a href="#experience" class="btn btn-secondary">${t('home.featuredViewAll')}</a></div>
  </div></section>

  <section class="section section-tinted"><div class="shell">
    <div class="section-head"><div class="kicker">${t('nav').live.toUpperCase()}</div><h2>${t('home.liveTitle')}</h2><p class="muted">${t('home.liveSub')}</p></div>
    <div class="pillar-row">
      ${LIVE_PILLARS.map(p=>`<div class="pillar">
        ${p.photo?`<div class="pillar-photo"><img src="${p.photo}" alt="" loading="lazy" onerror="this.closest('.pillar-photo').remove()"></div>`:''}
        <div class="pillar-icon">${icon(p.icon)}</div>
        <h4>${tr(p.title)}</h4><p class="muted">${tr(p.text)}</p>
      </div>`).join('')}
    </div>
    <div style="margin-top:18px"><a href="#live" class="btn btn-primary">${t('home.liveCta')}</a></div>
  </div></section>

  <section class="section"><div class="shell">
    <div class="section-head"><div class="kicker">${t('nav').work.toUpperCase()}</div><h2>${t('home.workTitle')}</h2><p class="muted">${t('home.workSub')}</p></div>
    <div class="grid grid-2" style="align-items:start">
      <div>
        <h4 class="chips-label">${t('home.workParksLabel')}</h4>
        <div class="chip-list">${INDUSTRIAL_PARKS.map(p=>`<div class="chip-item">${p.photo?`<span class="chip-photo"><img src="${p.photo}" alt="" loading="lazy"></span>`:`<span class="icon">${ICONS.factory}</span>`}<div><strong>${tr(p.name)}</strong><span class="muted">${tr(p.focus)}</span></div></div>`).join('')}</div>
        <a href="#work-invest" class="btn btn-secondary" style="margin-top:14px">${t('home.workCtaInvest')}</a>
      </div>
      <div>
        <h4 class="chips-label">${t('home.workJobsLabel')}</h4>
        <div class="chip-list">${JOBS.map(j=>`<div class="chip-item"><span class="icon">${ICONS[j.icon]}</span><div><strong>${tr(j.title)}</strong><span class="muted">${tr(j.org)}</span></div></div>`).join('')}</div>
        <a href="#work-invest" class="btn btn-secondary" style="margin-top:14px">${t('home.workCtaJobs')}</a>
      </div>
    </div>
  </div></section>

  <section class="section section-tinted"><div class="shell">
    <div class="section-head"><div class="kicker">${t('nav').stories.toUpperCase()}</div><h2>${t('home.storiesTeaser')}</h2><p class="muted">${t('home.storiesTeaserSub')}</p></div>
    <div class="grid grid-3">${STORIES.map(storyCard).join('')}</div>
    <p class="note illustrative" style="margin-top:4px">${t('home.storiesIllustrative')}</p>
    <div style="margin-top:14px"><a href="#stories" class="btn btn-secondary">${t('home.storiesViewAll')}</a></div>
  </div></section>
  `;
}
function storyCard(s){
  const initials = tr(s.name).split(/\s+/).filter(w=>/^[A-ZÀ-Ỹ]/.test(w)).slice(0,2).map(w=>w[0]).join('') || 'NB';
  if (s.photo) {
    return `<div class="card story-card" style="position:relative">
      <div class="card-art card-art-photo"><img src="${s.photo}" alt="" loading="lazy"></div>
      <div class="story-avatar story-avatar-sm" style="background:${s.avatarColor}">${initials}</div>
      <div class="card-body">
        <h3>${tr(s.name)}</h3>
        <p class="muted" style="font-weight:600">${tr(s.role)}</p>
        <p class="muted">${tr(s.excerpt)}</p>
      </div>
    </div>`;
  }
  return `<div class="card story-card">
    <div class="card-body" style="padding-top:22px">
      <div class="story-avatar" style="background:${s.avatarColor}">${initials}</div>
      <h3 style="margin-top:14px">${tr(s.name)}</h3>
      <p class="muted" style="font-weight:600">${tr(s.role)}</p>
      <p class="muted">${tr(s.excerpt)}</p>
    </div>
  </div>`;
}

/* ---------------- shared card renderers ---------------- */
function cardArt(photo, iconName, color){
  if (photo) return `<div class="card-art card-art-photo"><img src="${photo}" alt="" loading="lazy"></div>`;
  return `<div class="card-art" style="background:${color}14;color:${color}">${icon(iconName)}</div>`;
}
function attractionCard(a){
  const region = SUBREGIONS[a.sub];
  return `<div class="card">
    <a href="#attraction/${a.id}" class="card-link">${cardArt(a.photo, a.icon, region.color)}</a>
    <div class="card-body">
      <a href="#attraction/${a.id}" class="card-link"><h3>${tr(a.name)}</h3></a>
      <p class="muted">${tr(a.desc)}</p>
    </div>
    <div class="card-foot">
      <span class="price">${a.ticket}</span>
      <a class="btn btn-primary" style="padding:8px 14px;font-size:13px" href="#book-ticket/${a.id}">${t('exp.bookTicket')}</a>
    </div>
  </div>`;
}
function entertainmentCard(e){
  const region = SUBREGIONS[e.sub];
  return `<div class="card">
    ${cardArt(e.photo, e.icon, region.color)}
    <div class="card-body">
      <h3>${tr(e.name)}</h3>
      <p class="muted">${tr(e.desc)}</p>
      ${e.illustrative?`<p class="note illustrative">${t('exp.illustrativeTag')}</p>`:''}
    </div>
    <div class="card-foot">
      <span class="price">${t('exp.from')} ${e.priceFrom}</span>
    </div>
  </div>`;
}
function restaurantCard(r){
  const region = SUBREGIONS[r.sub];
  return `<div class="card">
    <a href="#restaurant/${r.id}" class="card-link">${cardArt(r.photo, 'fork', region.color)}</a>
    <div class="card-body">
      <a href="#restaurant/${r.id}" class="card-link"><h3>${r.name}</h3></a>
      <p class="muted">${tr(r.area)}</p>
      <p class="muted"><strong>${t('exp.specialty')}:</strong> ${tr(r.specialty)}</p>
      ${r.illustrative?`<p class="note illustrative">${t('exp.illustrativeTag')}</p>`:''}
    </div>
    <div class="card-foot">
      <span class="price">${'$'.repeat(r.priceLevel)}</span>
      <a class="btn btn-primary" style="padding:8px 14px;font-size:13px" href="#book-table/${r.id}">${t('exp.bookTable')}</a>
    </div>
  </div>`;
}
function stayCard(s){
  const region = SUBREGIONS[s.sub];
  return `<div class="card">
    <a href="#stay/${s.id}" class="card-link">${cardArt(s.photo, 'bed', region.color)}</a>
    <div class="card-body">
      <a href="#stay/${s.id}" class="card-link"><h3>${s.name}</h3></a>
      <p class="muted">${tr(s.area)} · ★ ${s.stars}</p>
      ${s.illustrative?`<p class="note illustrative">${t('exp.illustrativeTag')}</p>`:''}
    </div>
    <div class="card-foot">
      <span class="price">${t('exp.from')} ${s.priceFrom}${t('exp.perNight')}</span>
      <a class="btn btn-primary" style="padding:8px 14px;font-size:13px" href="#book-stay/${s.id}">${t('exp.bookStay')}</a>
    </div>
  </div>`;
}

/* ---------------- illustrated map ---------------- */
function renderMap(){
  const pins = ATTRACTIONS.filter(a => expFilter==='all' || a.sub===expFilter).map(a=>{
    const c = SUBREGIONS[a.sub].color;
    return `<g class="map-pin" data-id="${a.id}" transform="translate(${a.mx},${a.my})" onmouseenter="showPin(event,'${a.id}')" onmouseleave="hidePin()">
      <circle r="7" fill="${c}" stroke="#FFFDF7" stroke-width="2"/>
    </g>`;
  }).join('');
  return `
  <div class="map-wrap">
    <svg class="map-svg" viewBox="0 0 800 520" id="map-svg">
      <defs>
        <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#9FD8CE"/><stop offset="1" stop-color="#CFE9E2"/>
        </linearGradient>
      </defs>
      <path d="M150 90 C 60 160 60 260 140 330 C 70 380 70 450 160 480 L 300 500 C 380 470 420 420 400 360 C 460 400 560 400 600 340 C 660 300 660 220 600 170 C 560 110 470 90 400 130 C 340 80 220 60 150 90 Z" fill="#007566" opacity=".07"/>
      <path d="M60 300 C 180 260 260 320 340 300 C 420 280 520 320 620 260" stroke="url(#riverGrad)" stroke-width="22" fill="none" stroke-linecap="round" opacity=".8"/>
      <text x="200" y="230" font-family="Be Vietnam Pro" font-size="13" font-weight="800" fill="#007566" opacity=".55">${SUBREGIONS.ninhbinh[CURRENT_LANG]||SUBREGIONS.ninhbinh.en}</text>
      <text x="430" y="360" font-family="Be Vietnam Pro" font-size="13" font-weight="800" fill="#F4623F" opacity=".6">${SUBREGIONS.namdinh[CURRENT_LANG]||SUBREGIONS.namdinh.en}</text>
      <text x="170" y="130" font-family="Be Vietnam Pro" font-size="13" font-weight="800" fill="#2B6CB0" opacity=".6">${SUBREGIONS.hanam[CURRENT_LANG]||SUBREGIONS.hanam.en}</text>
      ${pins}
    </svg>
    <div class="map-tooltip" id="map-tooltip"></div>
    <div class="map-legend">
      ${Object.entries(SUBREGIONS).map(([k,v])=>`<span><span class="dot" style="background:${v.color}"></span>${v[CURRENT_LANG]||v.en}</span>`).join('')}
    </div>
    <p class="muted" style="margin-top:8px">${t('exp.mapNote')}</p>
  </div>`;
}
function showPin(ev,id){
  const a = ATTRACTIONS.find(x=>x.id===id); if(!a) return;
  const tip = document.getElementById('map-tooltip');
  const svg = document.getElementById('map-svg');
  const rect = svg.getBoundingClientRect();
  const pt = svg.createSVGPoint(); pt.x=a.mx; pt.y=a.my;
  const ctm = svg.getScreenCTM();
  const screen = pt.matrixTransform(ctm);
  const wrapRect = svg.parentElement.getBoundingClientRect();
  tip.style.left = (screen.x - wrapRect.left) + 'px';
  tip.style.top = (screen.y - wrapRect.top) + 'px';
  tip.textContent = tr(a.name);
  tip.style.display = 'block';
}
function hidePin(){ const tip=document.getElementById('map-tooltip'); if(tip) tip.style.display='none'; }

/* ---------------- EXPERIENCE (listing, search, category nav) ---------------- */
let __lastExpPresetId;
function renderExperience(presetCategory){
  if(presetCategory !== __lastExpPresetId){
    __lastExpPresetId = presetCategory;
    if(presetCategory && ['all','food','stay','attraction'].includes(presetCategory)) expCategory = presetCategory;
  }
  const filterBtns = ['all', ...Object.keys(SUBREGIONS)].map(k=>{
    const label = k==='all' ? t('exp.filterAll') : (SUBREGIONS[k][CURRENT_LANG]||SUBREGIONS[k].en);
    return `<button class="${expFilter===k?'active':''}" data-filter="${k}">${label}</button>`;
  }).join('');
  const catTabs = [
    {k:'all', label:t('exp.catAll')},
    {k:'food', label:t('exp.catFood')},
    {k:'stay', label:t('exp.catStay')},
    {k:'attraction', label:t('exp.catAttraction')},
  ].map(c=>`<button class="${expCategory===c.k?'active':''}" data-cat="${c.k}">${c.label}</button>`).join('');

  return `
  <section class="section" style="padding-bottom:0"><div class="shell">
    <div class="kicker">${t('exp.kicker')}</div>
    <h1 style="font-size:36px">${t('exp.h1')}</h1>
    <p class="lead">${t('exp.sub')}</p>
  </div></section>

  <section class="section" style="padding-top:0"><div class="shell">${heritageBannerHtml()}</div></section>

  <section class="section"><div class="shell">
    <h3 style="margin-bottom:10px">${t('exp.mapTitle')}</h3>
    ${renderMap()}
  </div></section>

  <section class="section"><div class="shell">
    <div class="exp-toolbar">
      <input type="search" id="exp-search" class="exp-search" placeholder="${t('exp.searchPlaceholder')}" value="${(expQuery||'').replace(/"/g,'&quot;')}">
      <div class="filterbar" id="catbar">${catTabs}</div>
      <a class="btn btn-secondary" href="#transport" style="white-space:nowrap">${icon('compass')} ${t('exp.catTransport')}</a>
    </div>
    <div class="filterbar" id="filterbar">${filterBtns}</div>
    <p class="muted" id="exp-noresults" style="display:none;margin:10px 0 0">${t('exp.noResults')}</p>

    <div id="sec-attraction">
      <h2>${t('exp.attractionsTitle')}</h2>
      <p class="note" style="margin:-4px 0 14px">${t('exp.verifiedTag')}</p>
      <div class="grid grid-4" id="grid-attractions" style="margin-bottom:40px"></div>
    </div>

    <div id="sec-food">
      <h2>${t('exp.restaurantsTitle')}</h2>
      <p class="note" style="margin:-4px 0 14px">${t('exp.verifiedTag')}</p>
      <div class="grid grid-4" id="grid-restaurants" style="margin-bottom:40px"></div>
    </div>

    <div id="sec-stay">
      <h2>${t('exp.staysTitle')}</h2>
      <p class="note" style="margin:-4px 0 14px">${t('exp.verifiedTag')}</p>
      <div class="grid grid-4" id="grid-stays" style="margin-bottom:40px"></div>
    </div>

    <div id="sec-ent">
      <h2>${t('exp.entertainmentTitle')}</h2>
      <p class="note illustrative" style="margin:-4px 0 14px">${t('exp.illustrativeTag')}</p>
      <div class="grid grid-4" id="grid-entertainment"></div>
    </div>
  </div></section>
  `;
}
function emptyMsg(){ return `<p class="muted">—</p>`; }

function applyExpFilters(){
  const q = (expQuery||'').trim().toLowerCase();
  const matches = (s) => !q || (s||'').toLowerCase().includes(q);
  const attractions = ATTRACTIONS.filter(a=>(expFilter==='all'||a.sub===expFilter) && matches(tr(a.name)));
  const restaurants = RESTAURANTS.filter(r=>(expFilter==='all'||r.sub===expFilter) && matches(r.name));
  const stays = STAYS.filter(s=>(expFilter==='all'||s.sub===expFilter) && matches(s.name));
  const entertainment = ENTERTAINMENT.filter(e=>(expFilter==='all'||e.sub===expFilter) && matches(tr(e.name)));

  const showFood = expCategory==='all'||expCategory==='food';
  const showStay = expCategory==='all'||expCategory==='stay';
  const showAttr = expCategory==='all'||expCategory==='attraction';

  const set = (id, show) => { const el=document.getElementById(id); if(el) el.style.display = show?'':'none'; };
  set('sec-attraction', showAttr);
  set('sec-ent', showAttr);
  set('sec-food', showFood);
  set('sec-stay', showStay);

  const fill = (id, arr, renderer) => { const el=document.getElementById(id); if(el) el.innerHTML = arr.map(renderer).join('') || emptyMsg(); };
  fill('grid-attractions', attractions, attractionCard);
  fill('grid-restaurants', restaurants, restaurantCard);
  fill('grid-stays', stays, stayCard);
  fill('grid-entertainment', entertainment, entertainmentCard);

  const total = (showAttr?attractions.length+entertainment.length:0) + (showFood?restaurants.length:0) + (showStay?stays.length:0);
  const noRes = document.getElementById('exp-noresults');
  if(noRes) noRes.style.display = (q && total===0) ? '' : 'none';
}
function bindExperienceEvents(){
  const search = document.getElementById('exp-search');
  if(search){
    search.addEventListener('input', ()=>{ expQuery = search.value; applyExpFilters(); });
  }
  const catbar = document.getElementById('catbar');
  if(catbar){
    catbar.querySelectorAll('button').forEach(btn=>{
      btn.addEventListener('click', ()=>{ expCategory = btn.dataset.cat; render({keepScroll:true}); });
    });
  }
  applyExpFilters();
}

/* ---------------- shared detail-page helpers ---------------- */
function vnd(n){ return Math.round(Number(n)).toLocaleString('vi-VN') + ' ₫'; }
function infoRow(label, value){
  return `<div class="info-row"><span class="info-label">${label}</span><span class="info-value${value?'':' muted'}">${value || t('exp.notAvailable')}</span></div>`;
}
function addressRow(address, mapQueryText){
  const text = address || t('exp.notAvailable');
  return `<div class="info-row"><span class="info-label">${t('exp.addressLabel')}</span><span class="info-value">${text} — <a href="${mapLink(mapQueryText)}" target="_blank" rel="noopener">${t('exp.mapLinkLabel')}</a></span></div>`;
}
function contactBlock(contact){
  if(!contact) return '';
  const phone = contact.phone ? `<a href="tel:${contact.phone.replace(/[^\d+]/g,'')}">${contact.phone}</a>` : null;
  const email = contact.email ? `<a href="mailto:${contact.email}">${contact.email}</a>` : null;
  const website = contact.website ? `<a href="${contact.website}" target="_blank" rel="noopener">${contact.website.replace(/^https?:\/\//,'')}</a>` : null;
  const fb = contact.facebook ? `<a href="${contact.facebook}" target="_blank" rel="noopener">Facebook</a>` : null;
  return `${infoRow(t('exp.phoneLabel'), phone)}${infoRow(t('exp.emailLabel'), email)}${infoRow(t('exp.websiteLabel'), website)}${infoRow(t('exp.facebookLabel'), fb)}`;
}
function ratingBlock(rating, count){
  if(rating==null) return '';
  const full = Math.round(rating);
  const stars = Array.from({length:5},(_,i)=>`<span class="star${i<full?' filled':''}">★</span>`).join('');
  return `<div class="rating-block">${stars} <strong>${rating.toFixed(1)}</strong>${t('exp.ratingOf5')} <span class="muted">(${count} ${t('exp.reviewsCount')})</span></div>`;
}
function reviewsBlock(reviews, kind, itemId){
  if(!reviews || !reviews.length) return '';
  return `<div class="reviews-list">${reviews.map((r,idx)=>{
    const rid = `static:${kind}:${itemId}:${idx}`;
    const count = (heritageState.staticHelpful && heritageState.staticHelpful[rid]) || 0;
    const voted = !!(heritageState.helpful && heritageState.helpful[rid]);
    return `<div class="review-card">
      <div class="review-head"><strong>${r.author}</strong><span class="stars-mini">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</span></div>
      <p class="muted">${tr(r.text)}</p>
      <div class="review-foot"><button class="btn btn-ghost btn-sm helpful-btn" data-review="${rid}">${voted?t('review.helpfulDone'):t('review.helpfulBtn')} (${count})</button></div>
    </div>`;
  }).join('')}</div>`;
}
function notFoundPage(){
  return `<div class="shell stub-wrap"><h1>404</h1><p class="lead">—</p><a class="btn btn-primary" href="#experience">${t('exp.backToExperience')}</a></div>`;
}

/* ---------------- DETAIL PAGES ---------------- */
function renderRestaurantDetail(id){
  const r = RESTAURANTS.find(x=>x.id===id);
  const d = RESTAURANT_DETAILS[id];
  if(!r || !d) return notFoundPage();
  const mapQuery = `${r.name}, ${tr(r.area)}, Ninh Bình`;
  return `
  <section class="detail-hero" style="background-image:linear-gradient(180deg, rgba(15,46,43,.15), rgba(15,46,43,.85)), url('${r.photo || 'assets/photos/trang-an.jpg'}')">
    <div class="shell">
      <a href="#experience" class="back-link">${t('exp.backToExperience')}</a>
      <div class="kicker kicker-onphoto">${t('exp.restaurantsTitle')}</div>
      <h1 class="hero-h1">${r.name}</h1>
      <p class="lead-onphoto">${tr(r.area)} · ${tr(r.specialty)}</p>
    </div>
  </section>
  <section class="section"><div class="shell detail-grid">
    <div class="detail-main">
      <p>${tr(d.intro)}</p>
      ${ratingBlock(d.rating, d.reviewCount)}
      <h3>${t('exp.menuTitle')}</h3>
      <p class="note illustrative">${t('exp.estimatedPriceTag')}${d.priceRangeNote? ' — '+tr(d.priceRangeNote):''}</p>
      <table class="price-table">${d.menu.map(m=>`<tr><td>${tr(m.name)}</td><td class="price-cell">${vnd(m.price)}</td></tr>`).join('')}</table>
      <h3>${t('exp.reviewsTitle')}</h3>
      <p class="note illustrative">${t('exp.illustrativeReviewNote')}</p>
      ${reviewsBlock(d.reviews, 'restaurant', r.id)}
      ${demoFeedbackSectionHtml('restaurant', r.id, r.name, tr(r.area))}
    </div>
    <aside class="detail-side">
      <div class="info-card">
        ${addressRow(d.address, mapQuery)}
        <div class="info-row"><span class="info-label">${t('exp.hoursLabel')}</span><span class="info-value">${tr(d.hours)}</span></div>
        ${contactBlock(d.contact)}
      </div>
      <a href="#book-table/${r.id}" class="btn btn-primary" style="width:100%;text-align:center;margin-top:16px">${t('exp.bookTable')}</a>
    </aside>
  </div></section>`;
}
function renderStayDetail(id){
  const s = STAYS.find(x=>x.id===id);
  const d = STAY_DETAILS[id];
  if(!s || !d) return notFoundPage();
  const mapQuery = `${s.name}, ${tr(s.area)}, Ninh Bình`;
  return `
  <section class="detail-hero" style="background-image:linear-gradient(180deg, rgba(15,46,43,.15), rgba(15,46,43,.85)), url('${s.photo || 'assets/photos/tam-coc.jpg'}')">
    <div class="shell">
      <a href="#experience" class="back-link">${t('exp.backToExperience')}</a>
      <div class="kicker kicker-onphoto">${t('exp.staysTitle')}</div>
      <h1 class="hero-h1">${s.name}</h1>
      <p class="lead-onphoto">${tr(s.area)} · ★ ${s.stars}</p>
    </div>
  </section>
  <section class="section"><div class="shell detail-grid">
    <div class="detail-main">
      <p>${tr(d.intro)}</p>
      ${ratingBlock(d.rating, d.reviewCount)}
      <h3>${t('exp.roomsTitle')}</h3>
      <p class="note illustrative">${t('exp.estimatedPriceTag')}</p>
      <table class="price-table room-table">
        <thead><tr><th></th><th>${t('exp.perNight2')}</th><th>${t('exp.extraGuestLabel')}</th><th></th></tr></thead>
        <tbody>${d.rooms.map(rm=>`<tr><td><strong>${tr(rm.name)}</strong><div class="muted" style="font-size:12px">${rm.facilities.map(f=>tr(f)).join(' · ')}</div></td><td class="price-cell">${vnd(rm.pricePerNight)}</td><td class="price-cell">${vnd(rm.extraGuestFee)}</td><td><a class="btn btn-secondary" style="padding:6px 12px;font-size:12px" href="#book-stay/${s.id}">${t('exp.bookStay')}</a></td></tr>`).join('')}</tbody>
      </table>
      <h3>${t('exp.reviewsTitle')}</h3>
      <p class="note illustrative">${t('exp.illustrativeReviewNote')}</p>
      ${reviewsBlock(d.reviews, 'stay', s.id)}
      ${demoFeedbackSectionHtml('stay', s.id, s.name, tr(s.area))}
    </div>
    <aside class="detail-side">
      <div class="info-card">
        ${addressRow(d.address, mapQuery)}
        <div class="info-row"><span class="info-label">${t('exp.checkinLabel')}</span><span class="info-value">${d.checkin}</span></div>
        <div class="info-row"><span class="info-label">${t('exp.checkoutLabel')}</span><span class="info-value">${d.checkout}</span></div>
        ${contactBlock(d.contact)}
      </div>
      <a href="#book-stay/${s.id}" class="btn btn-primary" style="width:100%;text-align:center;margin-top:16px">${t('exp.bookStay')}</a>
    </aside>
  </div></section>`;
}
function renderAttractionDetail(id){
  const a = ATTRACTIONS.find(x=>x.id===id);
  const d = ATTRACTION_DETAILS[id];
  if(!a || !d) return notFoundPage();
  const mapQuery = `${tr(a.name)}, Ninh Bình`;
  const freeLabel = CURRENT_LANG==='vi' ? 'Miễn phí' : CURRENT_LANG==='zh' ? '免费' : 'Free';
  return `
  <section class="detail-hero" style="background-image:linear-gradient(180deg, rgba(15,46,43,.15), rgba(15,46,43,.85)), url('${a.photo || 'assets/photos/hang-mua.jpg'}')">
    <div class="shell">
      <a href="#experience" class="back-link">${t('exp.backToExperience')}</a>
      <div class="kicker kicker-onphoto">${t('exp.attractionsTitle')}</div>
      <h1 class="hero-h1">${tr(a.name)}</h1>
      <p class="lead-onphoto">${a.duration}</p>
    </div>
  </section>
  <section class="section"><div class="shell detail-grid">
    <div class="detail-main">
      <p>${tr(a.desc)}</p>
      ${ratingBlock(d.rating, d.reviewCount)}
      <h3>${t('exp.ticketTypesTitle')}</h3>
      <table class="price-table">${d.ticketTypes.map(tt=>`<tr><td>${tr(tt.label)}</td><td class="price-cell">${tt.price===0?freeLabel:vnd(tt.price)}</td></tr>`).join('')}</table>
      <p class="muted" style="font-size:13px">${t('exp.officialSourceLabel')}: ${tr(d.priceSource)}</p>
      <h3>${t('exp.guidelinesTitle')}</h3>
      <p>${tr(d.guidelines)}</p>
      <h3>${t('exp.reviewsTitle')}</h3>
      <p class="note illustrative">${t('exp.illustrativeReviewNote')}</p>
      ${reviewsBlock(d.reviews, 'attraction', a.id)}
      ${demoFeedbackSectionHtml('attraction', a.id, tr(a.name), '')}
    </div>
    <aside class="detail-side">
      <div class="info-card">
        ${addressRow(d.address, mapQuery)}
        <div class="info-row"><span class="info-label">${t('exp.ticket')}</span><span class="info-value">${a.ticket}</span></div>
        ${contactBlock(d.contact)}
      </div>
      <a href="#book-ticket/${a.id}" class="btn btn-primary" style="width:100%;text-align:center;margin-top:16px">${t('exp.bookTicket')}</a>
    </aside>
  </div></section>`;
}

/* ---------------- BOOKING PAGES (table / stay / ticket) ---------------- */
function renderBookingPage(kind, presetId){
  const titleKey = kind==='table' ? 'formTitleTable' : kind==='stay' ? 'formTitleStay' : 'formTitleTicket';
  const backHref = (kind==='table' && presetId) ? `#restaurant/${presetId}`
    : (kind==='stay' && presetId) ? `#stay/${presetId}`
    : (kind==='ticket' && presetId) ? `#attraction/${presetId}` : '#experience';

  let selectorHtml = '';
  if(kind==='table'){
    const opts = RESTAURANTS.map(r=>`<option value="${r.id}" ${presetId===r.id?'selected':''}>${r.name}</option>`).join('');
    selectorHtml = `<label>${t('book.selectRestaurant')}<select id="bk-item" required><option value="">—</option>${opts}</select></label>`;
  } else if(kind==='stay'){
    const opts = STAYS.map(s=>`<option value="${s.id}" ${presetId===s.id?'selected':''}>${s.name}</option>`).join('');
    selectorHtml = `<label>${t('book.selectStay')}<select id="bk-item" required><option value="">—</option>${opts}</select></label>`;
  } else {
    const opts = ATTRACTIONS.filter(a=>ATTRACTION_DETAILS[a.id]).map(a=>`<option value="${a.id}" ${presetId===a.id?'selected':''}>${tr(a.name)}</option>`).join('');
    selectorHtml = `<label>${t('book.selectAttraction')}<select id="bk-item" required><option value="">—</option>${opts}</select></label>`;
  }

  const extraFieldsHtml = kind==='table' ? `
      <label>${t('book.dateLabel')}<input type="date" id="bk-date" required></label>
      <label>${t('book.timeLabel')}<input type="time" id="bk-time" required></label>
      <label>${t('book.guestsLabel')}<input type="number" id="bk-guests" min="1" value="2" required></label>
    ` : kind==='stay' ? `
      <label>${t('book.checkinDateLabel')}<input type="date" id="bk-checkin" required></label>
      <label>${t('book.checkoutDateLabel')}<input type="date" id="bk-checkout" required></label>
      <label>${t('book.roomTypeLabel')}<select id="bk-room" required><option value="">—</option></select></label>
      <label>${t('book.guestsLabel')}<input type="number" id="bk-guests" min="1" value="2" required></label>
    ` : `
      <label>${t('book.dateLabel')}<input type="date" id="bk-date" required></label>
      <label>${t('book.ticketTypeLabel')}<select id="bk-ticket-type" required><option value="">—</option></select></label>
      <label>${t('book.quantityLabel')}<input type="number" id="bk-qty" min="1" value="2" required></label>
    `;

  return `
  <section class="section"><div class="shell">
    <a href="${backHref}" class="back-link">${t('book.backLink')}</a>
    <h1 style="font-size:30px;margin-top:8px">${t('exp.'+titleKey)}</h1>
    <p class="note illustrative">${t('book.demoNotice')}</p>

    <div id="booking-step-form" class="booking-card">
      <form id="booking-form" class="booking-form">
        ${selectorHtml}
        ${extraFieldsHtml}
        <label>${t('book.nameLabel')}<input type="text" id="bk-name" required></label>
        <label>${t('book.contactLabel')}<input type="text" id="bk-contact" required></label>
        <div class="booking-total" id="bk-total-row" style="display:none">
          <span>${t('book.estimatedTotalLabel')}</span><strong id="bk-total-value">0 ₫</strong>
        </div>
        <p class="form-error" id="bk-error" style="display:none">${t('book.requiredError')}</p>
        <button type="submit" class="btn btn-primary" style="margin-top:10px">${t('book.reviewTitle')}</button>
      </form>
    </div>

    <div id="booking-step-review" class="booking-card" style="display:none">
      <h3>${t('book.reviewTitle')}</h3>
      <div id="bk-review-body"></div>
      <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
        <button class="btn btn-secondary" id="bk-edit-btn" type="button">${t('book.backLink')}</button>
        <button class="btn btn-primary" id="bk-submit-btn" type="button">${t('book.submitBtn')}</button>
      </div>
    </div>

    <div id="booking-step-success" class="booking-card" style="display:none">
      <h3>${t('book.successTitle')}</h3>
      <p>${t('book.successBody')}</p>
      <div class="booking-total"><span>${t('book.referenceLabel')}</span><strong id="bk-ref"></strong></div>
      <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
        <a class="btn btn-secondary" href="#experience">${t('book.viewHomeBtn')}</a>
        <button class="btn btn-primary" id="bk-again-btn" type="button">${t('book.newBookingBtn')}</button>
      </div>
    </div>
  </div></section>`;
}
function bindBookingEvents(kind){
  const itemSel = document.getElementById('bk-item');
  const roomSel = document.getElementById('bk-room');
  const ticketTypeSel = document.getElementById('bk-ticket-type');
  const totalRow = document.getElementById('bk-total-row');
  const totalValue = document.getElementById('bk-total-value');
  if(!itemSel) return;

  function populateDependent(){
    if(kind==='stay' && roomSel){
      const d = STAY_DETAILS[itemSel.value];
      roomSel.innerHTML = '<option value="">—</option>' + (d ? d.rooms.map(r=>`<option value="${r.id}">${tr(r.name)} (${vnd(r.pricePerNight)}${t('exp.perNight2')})</option>`).join('') : '');
    }
    if(kind==='ticket' && ticketTypeSel){
      const d = ATTRACTION_DETAILS[itemSel.value];
      ticketTypeSel.innerHTML = '<option value="">—</option>' + (d ? d.ticketTypes.map(tt=>`<option value="${tt.id}">${tr(tt.label)} (${tt.price===0?'—':vnd(tt.price)})</option>`).join('') : '');
    }
  }
  function computeTotal(){
    if(kind==='stay'){
      const d = STAY_DETAILS[itemSel.value];
      const room = d && roomSel && d.rooms.find(r=>r.id===roomSel.value);
      const ciEl = document.getElementById('bk-checkin'), coEl = document.getElementById('bk-checkout'), gEl = document.getElementById('bk-guests');
      const guests = parseInt((gEl&&gEl.value)||'0',10);
      if(room && ciEl.value && coEl.value){
        const nights = Math.max(1, Math.round((new Date(coEl.value)-new Date(ciEl.value))/86400000));
        const extraPerNight = Math.max(0, guests-2) * room.extraGuestFee;
        const total = nights*(room.pricePerNight+extraPerNight);
        if(totalRow){ totalRow.style.display=''; totalValue.textContent = `${vnd(total)} (${nights} ${t('book.nightsLabel')})`; }
        return total;
      }
    } else if(kind==='ticket'){
      const d = ATTRACTION_DETAILS[itemSel.value];
      const tt = d && ticketTypeSel && d.ticketTypes.find(x=>x.id===ticketTypeSel.value);
      const qEl = document.getElementById('bk-qty');
      const qty = parseInt((qEl&&qEl.value)||'0',10);
      if(tt && qty){
        const total = tt.price*qty;
        if(totalRow){ totalRow.style.display=''; totalValue.textContent = vnd(total); }
        return total;
      }
    }
    if(totalRow) totalRow.style.display='none';
    return null;
  }

  itemSel.addEventListener('change', ()=>{ populateDependent(); computeTotal(); });
  populateDependent();
  ['bk-checkin','bk-checkout','bk-guests','bk-qty'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.addEventListener('input', computeTotal);
  });
  if(roomSel) roomSel.addEventListener('change', computeTotal);
  if(ticketTypeSel) ticketTypeSel.addEventListener('change', computeTotal);
  computeTotal();

  const form = document.getElementById('booking-form');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const required = ['bk-item','bk-name','bk-contact'].concat(
      kind==='table' ? ['bk-date','bk-time','bk-guests'] :
      kind==='stay' ? ['bk-checkin','bk-checkout','bk-room','bk-guests'] :
      ['bk-date','bk-ticket-type','bk-qty']
    );
    let ok = true;
    required.forEach(id=>{ const el=document.getElementById(id); if(el && !el.value) ok=false; });
    const err = document.getElementById('bk-error');
    if(!ok){ err.style.display=''; return; }
    err.style.display='none';

    const itemLabel = itemSel.options[itemSel.selectedIndex].text;
    const name = document.getElementById('bk-name').value;
    const contact = document.getElementById('bk-contact').value;
    const lines = [infoRow(t(kind==='table'?'book.selectRestaurant':kind==='stay'?'book.selectStay':'book.selectAttraction'), itemLabel)];
    if(kind==='table'){
      lines.push(infoRow(t('book.dateLabel'), document.getElementById('bk-date').value));
      lines.push(infoRow(t('book.timeLabel'), document.getElementById('bk-time').value));
      lines.push(infoRow(t('book.guestsLabel'), document.getElementById('bk-guests').value));
    } else if(kind==='stay'){
      lines.push(infoRow(t('book.checkinDateLabel'), document.getElementById('bk-checkin').value));
      lines.push(infoRow(t('book.checkoutDateLabel'), document.getElementById('bk-checkout').value));
      lines.push(infoRow(t('book.roomTypeLabel'), roomSel.options[roomSel.selectedIndex].text));
      lines.push(infoRow(t('book.guestsLabel'), document.getElementById('bk-guests').value));
    } else {
      lines.push(infoRow(t('book.dateLabel'), document.getElementById('bk-date').value));
      lines.push(infoRow(t('book.ticketTypeLabel'), ticketTypeSel.options[ticketTypeSel.selectedIndex].text));
      lines.push(infoRow(t('book.quantityLabel'), document.getElementById('bk-qty').value));
    }
    lines.push(infoRow(t('book.nameLabel'), name));
    lines.push(infoRow(t('book.contactLabel'), contact));
    const total = computeTotal();
    if(total!=null) lines.push(infoRow(t('book.estimatedTotalLabel'), vnd(total)));

    document.getElementById('bk-review-body').innerHTML = lines.join('');
    document.getElementById('booking-step-form').style.display='none';
    document.getElementById('booking-step-review').style.display='';
    window.scrollTo({top:0,behavior:'smooth'});
  });

  const editBtn = document.getElementById('bk-edit-btn');
  if(editBtn) editBtn.addEventListener('click', ()=>{
    document.getElementById('booking-step-review').style.display='none';
    document.getElementById('booking-step-form').style.display='';
  });
  const submitBtn = document.getElementById('bk-submit-btn');
  if(submitBtn) submitBtn.addEventListener('click', ()=>{
    const ref = 'NB-' + Math.random().toString(36).slice(2,8).toUpperCase();
    document.getElementById('bk-ref').textContent = ref;
    document.getElementById('booking-step-review').style.display='none';
    document.getElementById('booking-step-success').style.display='';
    window.scrollTo({top:0,behavior:'smooth'});
  });
  const againBtn = document.getElementById('bk-again-btn');
  if(againBtn) againBtn.addEventListener('click', ()=>{
    form.reset();
    document.getElementById('booking-step-success').style.display='none';
    document.getElementById('booking-step-form').style.display='';
    if(totalRow) totalRow.style.display='none';
  });
}

/* ---------------- TRANSPORTATION (Đặt xe) ---------------- */
function renderTransportPage(legId){
  let fromId = '', toId = '';
  if(legId && legId.includes('|')){ const parts = legId.split('|'); fromId = parts[0]; toId = parts[1]; }
  const pts = ATTRACTIONS;
  const fromOpts = pts.map(a=>`<option value="${a.id}" ${fromId===a.id?'selected':''}>${tr(a.name)}</option>`).join('');
  const toOpts = pts.map(a=>`<option value="${a.id}" ${toId===a.id?'selected':''}>${tr(a.name)}</option>`).join('');
  const catOpts = ['bike','car','premium','suv'].map(c=>`<option value="${c}">${tr(VEHICLE_CATEGORY_LABELS[c])}</option>`).join('');
  const providerCards = TRANSPORT_PROVIDERS.map(p=>`<div class="card transport-provider-card">
    <div class="card-body">
      <h3>${p.name}</h3>
      <p class="muted">${tr(p.desc)}</p>
      <p class="muted" style="font-size:13px">${Object.keys(p.categories).map(c=>tr(VEHICLE_CATEGORY_LABELS[c])).join(' · ')}</p>
      ${p.hotline?`<p class="muted" style="font-size:13px">${t('transport.hotlineLabel')}: <a href="tel:${p.hotline.replace(/[^\d+]/g,'')}">${p.hotline}</a></p>`:`<p class="muted" style="font-size:13px">${t('transport.hotlineLabel')}: ${t('exp.notAvailable')}</p>`}
    </div>
    <div class="card-foot"><a class="btn btn-primary" href="${p.website}" target="_blank" rel="noopener">${t('transport.openAppBtn')}</a></div>
  </div>`).join('');

  return `
  <section class="section"><div class="shell">
    <a href="#experience" class="back-link-dark">${t('exp.backToExperience')}</a>
    <div class="kicker">${t('transport.kicker')}</div>
    <h1 style="font-size:34px">${t('transport.h1')}</h1>
    <p class="lead">${t('transport.sub')}</p>
  </div></section>
  <section class="section" style="padding-top:0"><div class="shell">
    <div class="grid grid-3">${providerCards}</div>
  </div></section>
  <section class="section"><div class="shell">
    <h2>${t('transport.calcTitle')}</h2>
    <p class="note illustrative">${t('transport.demoNotice')}</p>
    <div class="booking-card">
      <form class="booking-form" id="transport-form">
        <label>${t('transport.pickupLabel')}<select id="tp-from"><option value="">—</option>${fromOpts}</select></label>
        <label>${t('transport.destinationLabel')}<select id="tp-to"><option value="">—</option>${toOpts}</select></label>
        <label>${t('transport.manualDistanceLabel')}<input type="number" id="tp-manual-km" min="0" step="0.5" placeholder="${t('transport.manualDistancePlaceholder')}"></label>
        <label>${t('transport.vehicleCategoryLabel')}<select id="tp-category">${catOpts}</select></label>
        <label>${t('transport.passengersLabel')}<input type="number" id="tp-pax" min="1" value="2"></label>
      </form>
      <div id="transport-result" style="margin-top:14px"></div>
    </div>
  </div></section>`;
}
function computeTransportDistance(){
  const fromSel = document.getElementById('tp-from'), toSel = document.getElementById('tp-to');
  const manual = document.getElementById('tp-manual-km');
  if(manual && manual.value) return parseFloat(manual.value);
  if(!fromSel || !toSel || !fromSel.value || !toSel.value || fromSel.value===toSel.value) return null;
  const ga = HERITAGE_GEO[fromSel.value], gb = HERITAGE_GEO[toSel.value];
  if(!ga||!gb) return null;
  return haversineKm(ga.lat,ga.lng,gb.lat,gb.lng) * 1.3;
}
function renderTransportResult(){
  const target = document.getElementById('transport-result');
  if(!target) return;
  const dist = computeTransportDistance();
  const catSel = document.getElementById('tp-category');
  const category = catSel ? catSel.value : 'car';
  if(dist==null){
    target.innerHTML = `<p class="muted">${t('transport.needInputNote')}</p>`;
    return;
  }
  const rows = estimateFareRange(dist, category);
  target.innerHTML = `
    <div class="info-row"><span class="info-label">${t('transport.distanceLabel')}</span><span class="info-value">~${dist.toFixed(1)} km</span></div>
    <table class="price-table">
      <thead><tr><th>${t('transport.providerLabel')}</th><th>${t('transport.capacityLabel')}</th><th>${t('transport.estFareLabel')}</th><th></th></tr></thead>
      <tbody>${rows.length ? rows.map(r=>`<tr><td>${r.provider.name}</td><td>${r.provider.categories[category].capacity}</td><td class="price-cell">${vnd(r.low)}–${vnd(r.high)}</td><td><a class="btn btn-secondary" style="padding:6px 12px;font-size:12px" href="${r.provider.website}" target="_blank" rel="noopener">${t('transport.openAppBtn')}</a></td></tr>`).join('') : `<tr><td colspan="4" class="muted">${t('exp.notAvailable')}</td></tr>`}</tbody>
    </table>
    <p class="note illustrative">${t('transport.estimateDisclaimer')}</p>`;
}
function bindTransportEvents(){
  ['tp-from','tp-to','tp-manual-km','tp-category','tp-pax'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.addEventListener(el.tagName==='SELECT'?'change':'input', renderTransportResult);
  });
  renderTransportResult();
}

/* ---------------- STUB PAGES ---------------- */
function renderStub(route){
  const map = {
    'live': { icon:'home', title: t('stub.liveTitle'), sub: t('stub.liveSub') },
    'work-invest': { icon:'growth', title: t('stub.workTitle'), sub: t('stub.workSub') },
    'stories': { icon:'leaf', title: t('stub.storiesTitle'), sub: t('stub.storiesSub') },
  };
  const d = map[route];
  return `<div class="shell stub-wrap">
    <div class="stub-icon">${ICONS[d.icon]}</div>
    <h1>${d.title}</h1>
    <p class="lead">${d.sub}</p>
    <div class="stub-tag">${t('home.comingSoon')}</div>
    <p class="muted" style="max-width:520px;margin:22px auto 0">${t('stub.note')}</p>
  </div>`;
}

/* ---------------- router / render ---------------- */
let __lastRoute = null;
function render(opts){
  const resetScroll = !(opts && opts.keepScroll);
  const { route, id } = parseHash();
  const navRoute = currentRoute();
  const app = document.getElementById('app');
  let body = '';
  if (route === 'home') body = renderHome();
  else if (route === 'experience') body = renderExperience(id);
  else if (route === 'restaurant') body = renderRestaurantDetail(id);
  else if (route === 'stay') body = renderStayDetail(id);
  else if (route === 'attraction') body = renderAttractionDetail(id);
  else if (BOOK_ROUTES.includes(route)) body = renderBookingPage(route.replace('book-',''), id);
  else if (route === 'transport') body = renderTransportPage(id);
  else if (route === 'heritage') body = renderHeritageLanding();
  else if (route === 'heritage-journey') body = renderHeritageJourney(id);
  else if (route === 'heritage-passport') body = renderHeritagePassport();
  else if (route === 'heritage-map') body = renderHeritageMap();
  else if (ROUTES.includes(route)) body = renderStub(route);
  else body = renderHome();

  document.getElementById('topbar-slot').innerHTML = renderTopbar();
  app.innerHTML = body;
  document.getElementById('footer-slot').innerHTML = renderFooter();
  document.documentElement.lang = CURRENT_LANG;
  bindEvents();
  if (route === 'experience') bindExperienceEvents();
  if (BOOK_ROUTES.includes(route)) bindBookingEvents(route.replace('book-',''));
  if (route === 'transport') bindTransportEvents();
  if (DETAIL_ROUTES.includes(route)) bindDemoFeedbackEvents(route, id);
  if (route === 'heritage-journey') bindHeritageJourneyEvents(id);
  if (route === 'heritage-passport') bindHeritagePassportEvents();
  if (route === 'heritage-map') bindHeritageMapEvents();
  if (resetScroll && navRoute !== __lastRoute) window.scrollTo(0,0);
  __lastRoute = navRoute;
}

function bindEvents(){
  document.querySelectorAll('#langswitch button, #langswitch-footer button').forEach(btn=>{
    btn.addEventListener('click', ()=>{ setLang(btn.dataset.lang); render({keepScroll:true}); });
  });
  const filterbar = document.getElementById('filterbar');
  if (filterbar){
    filterbar.querySelectorAll('button').forEach(btn=>{
      btn.addEventListener('click', ()=>{ expFilter = btn.dataset.filter; render({keepScroll:true}); });
    });
  }
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);
