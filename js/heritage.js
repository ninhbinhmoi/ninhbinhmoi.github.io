/* ============================================================================
   DẤU CHÂN DI SẢN - HERITAGE FOOTPRINTS (flexible itineraries)
   + demo reviews/ratings feedback (shared by restaurant/stay/attraction pages)
   State, NFC check-in simulation (demo only - never claims to read a real
   NFC chip or verify actual location), and page renderers. Routes handled
   here: #heritage  #heritage-journey/:id  #heritage-passport  #heritage-map
   ============================================================================ */

const HERITAGE_KEY = 'nb_heritage_v2';
function loadHeritageState(){
  try{
    const raw = localStorage.getItem(HERITAGE_KEY);
    if(raw) return JSON.parse(raw);
    const old = localStorage.getItem('nb_heritage_v1');
    if(old){
      const o = JSON.parse(old);
      return { journey:o.journey||null, selectedStops:{}, visited:o.visited||{}, reviews:{}, helpful:{}, staticHelpful:{} };
    }
  }catch(e){}
  return { journey: null, selectedStops: {}, visited: {}, reviews: {}, helpful: {}, staticHelpful: {} };
}
function saveHeritageState(s){ try{ localStorage.setItem(HERITAGE_KEY, JSON.stringify(s)); }catch(e){} }
let heritageState = loadHeritageState();
function isVisited(id){ return !!(heritageState.visited && heritageState.visited[id]); }
function formatTs(iso){
  try{
    const d = new Date(iso);
    const loc = CURRENT_LANG==='vi' ? 'vi-VN' : CURRENT_LANG==='zh' ? 'zh-CN' : 'en-US';
    return d.toLocaleString(loc, {day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
  }catch(e){ return iso; }
}

/* ---------------- flexible itinerary: selected stops per package ---------------- */
function getSelectedStops(journeyId){
  if(heritageState.selectedStops && heritageState.selectedStops[journeyId]) return heritageState.selectedStops[journeyId].slice();
  const j = getJourney(journeyId);
  return j ? journeyAttractionIds(j) : [];
}
function setSelectedStops(journeyId, arr){
  heritageState.selectedStops = heritageState.selectedStops || {};
  heritageState.selectedStops[journeyId] = arr;
  saveHeritageState(heritageState);
}
function addStopToJourney(journeyId, attId){
  const arr = getSelectedStops(journeyId);
  if(arr.includes(attId)) return 'dup';
  const max = JOURNEY_MAXSTOPS[journeyId] || 99;
  if(arr.length >= max) return 'max';
  arr.push(attId);
  setSelectedStops(journeyId, arr);
  return 'ok';
}
function removeStopFromJourney(journeyId, attId){
  setSelectedStops(journeyId, getSelectedStops(journeyId).filter(id=>id!==attId));
}
function replaceStopInJourney(journeyId, oldId, newId){
  setSelectedStops(journeyId, getSelectedStops(journeyId).map(id=>id===oldId?newId:id));
}
function orderedSelectedStops(journeyId){
  const j = getJourney(journeyId);
  const suggested = j ? journeyAttractionIds(j) : [];
  const selected = getSelectedStops(journeyId);
  const ordered = suggested.filter(id=>selected.includes(id));
  selected.forEach(id=>{ if(!ordered.includes(id)) ordered.push(id); });
  return ordered;
}
function journeyProgress(journeyId){
  const stops = getSelectedStops(journeyId);
  const visitedCount = stops.filter(isVisited).length;
  const required = JOURNEY_REQUIRED[journeyId] || stops.length || 1;
  const pct = Math.min(100, Math.round(100*visitedCount/required));
  return { visitedCount, required, pct, complete: visitedCount >= required, stops };
}
function detourDeltaKm(orderedIds, oldId, newId){
  const idx = orderedIds.indexOf(oldId);
  const geo = id => HERITAGE_GEO[id];
  const dist = (x,y) => { const gx=geo(x), gy=geo(y); return (gx&&gy) ? haversineKm(gx.lat,gx.lng,gy.lat,gy.lng)*1.3 : 0; };
  if(idx<0) return 0;
  const prev = orderedIds[idx-1], next = orderedIds[idx+1];
  const before = (prev?dist(prev,oldId):0) + (next?dist(oldId,next):0);
  const after = (prev?dist(prev,newId):0) + (next?dist(newId,next):0);
  return after - before;
}

/* ---------------- nearby services + transport legs for the current stop set ---------------- */
function nearbyServicesFor(attractionIds){
  const subs = attractionIds.map(id=>{ const a=ATTRACTIONS.find(x=>x.id===id); return a&&a.sub; }).filter(Boolean);
  let topSub = 'ninhbinh';
  if(subs.length){
    const counts = {};
    subs.forEach(s=>counts[s]=(counts[s]||0)+1);
    topSub = Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];
  }
  return { restaurants: RESTAURANTS.filter(r=>r.sub===topSub).slice(0,3), stays: STAYS.filter(s=>s.sub===topSub).slice(0,3) };
}
function transportSuggestionsFor(orderedIds){
  const rows = [];
  for(let i=0;i<orderedIds.length-1;i++){
    const a = ATTRACTIONS.find(x=>x.id===orderedIds[i]), b = ATTRACTIONS.find(x=>x.id===orderedIds[i+1]);
    if(!a||!b) continue;
    const ga = HERITAGE_GEO[a.id], gb = HERITAGE_GEO[b.id];
    if(!ga||!gb) continue;
    const dist = haversineKm(ga.lat,ga.lng,gb.lat,gb.lng) * 1.3;
    const cat = suggestVehicleCategory(dist);
    rows.push({ from:a, to:b, dist, cat, fares: estimateFareRange(dist, cat) });
  }
  return rows;
}
function computeHeritageBudget(journeyId, travelers){
  const orderedIds = orderedSelectedStops(journeyId);
  const j = getJourney(journeyId);
  let tickets = 0;
  orderedIds.forEach(aid=>{
    const dd = ATTRACTION_DETAILS[aid];
    if(dd && dd.ticketTypes && dd.ticketTypes[0]) tickets += dd.ticketTypes[0].price * travelers;
  });
  const nearby = nearbyServicesFor(orderedIds);
  const avgMenu = arr => arr.length ? arr.reduce((s,r)=>{ const dd=RESTAURANT_DETAILS[r.id]; const avg = dd&&dd.menu&&dd.menu.length ? dd.menu.reduce((a,m)=>a+m.price,0)/dd.menu.length : 0; return s+avg; },0)/arr.length : 0;
  const days = Math.max(1, j ? j.days.length : 1);
  const food = avgMenu(nearby.restaurants) * travelers * 2 * days;
  const avgRoom = arr => arr.length ? arr.reduce((s,st)=>{ const dd=STAY_DETAILS[st.id]; return s+(dd&&dd.rooms&&dd.rooms[0]?dd.rooms[0].pricePerNight:0); },0)/arr.length : 0;
  const stay = avgRoom(nearby.stays) * Math.max(0, days-1);
  const legs = transportSuggestionsFor(orderedIds);
  const transport = legs.length
    ? legs.reduce((s,r)=>{ const avg = r.fares.reduce((a,f)=>a+(f.low+f.high)/2,0)/Math.max(1,r.fares.length); return s+avg; },0)
    : 350000*days;
  const total = tickets+food+stay+transport;
  return { tickets, food, stay, transport, total, perPerson: Math.round(total/Math.max(1,travelers)) };
}

/* ---------------- Experience-page entry banner ---------------- */
function heritageBannerHtml(){
  return `<div class="heritage-banner">
    <div class="heritage-banner-text">
      <div class="kicker" style="color:var(--color-gold)">${t('heritage.bannerKicker')}</div>
      <h2 style="margin:10px 0 4px;color:#fff">${t('heritage.bannerTitle')}</h2>
      <p class="serif-accent" style="color:#EFE9D8;font-style:italic">${t('heritage.bannerTag')}</p>
    </div>
    <a href="#heritage" class="btn btn-primary">${t('heritage.bannerCta')}</a>
  </div>`;
}
function buildDirectionsUrl(names){
  const withRegion = names.map(n=>n+', Ninh Bình');
  if(withRegion.length < 2) return mapLink(withRegion[0] || 'Ninh Bình');
  const origin = encodeURIComponent(withRegion[0]);
  const destination = encodeURIComponent(withRegion[withRegion.length-1]);
  const mids = withRegion.slice(1,-1).map(n=>encodeURIComponent(n)).join('|');
  let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`;
  if(mids) url += `&waypoints=${mids}`;
  return url;
}

/* ---------------- landing page ---------------- */
function renderHeritageLanding(){
  const cards = JOURNEYS.map(j=>{
    const stops = journeyAllStopIds(j).length;
    return `<div class="card heritage-card">
      <a href="#heritage-journey/${j.id}" class="card-link">${cardArt(j.cover, 'compass', '#007566')}</a>
      <div class="card-body">
        <span class="heritage-level-badge">${t('heritage.levelLabel')} ${j.level}</span>
        <a href="#heritage-journey/${j.id}" class="card-link"><h3>${tr(j.name)}</h3></a>
        <p class="muted">${tr(j.summary)}</p>
        <p class="muted"><strong>${t('heritage.durationLabel')}:</strong> ${tr(j.duration)} · ${stops} ${t('heritage.stopsLabel')}</p>
        <p class="muted">${t('heritage.requiredLabel')}: <strong>${JOURNEY_REQUIRED[j.id]}</strong></p>
      </div>
      <div class="card-foot"><a href="#heritage-journey/${j.id}" class="btn btn-primary" style="width:100%;text-align:center;justify-content:center">${t('heritage.viewJourney')}</a></div>
    </div>`;
  }).join('');

  return `
  <section class="section" style="padding-bottom:0"><div class="shell">
    <a href="#experience" class="back-link-dark">${t('exp.backToExperience')}</a>
    <div class="kicker">${t('heritage.bannerKicker')}</div>
    <h1 style="font-size:36px">${t('heritage.landingTitle')}</h1>
    <p class="lead">${t('heritage.landingSub')}</p>
    <p class="serif-accent" style="margin-top:2px">${t('heritage.bannerTag')}</p>
    <div style="display:flex;gap:10px;margin:16px 0 30px;flex-wrap:wrap">
      <a class="btn btn-secondary" href="#heritage-passport">${t('heritage.passportLink')}</a>
      <a class="btn btn-secondary" href="#heritage-map">${t('heritage.mapLink')}</a>
    </div>
  </div></section>
  <section class="section" style="padding-top:0"><div class="shell">
    <div class="grid grid-3">${cards}</div>
  </div></section>`;
}

/* ---------------- journey detail: demo itinerary (read-only) ---------------- */
function itineraryItemHtml(it){
  if(it.type==='note'){
    return `<div class="itinerary-row itinerary-note"><div class="it-time-col"><span class="it-time">${it.time}</span></div><span class="muted">${tr(it.text)}</span></div>`;
  }
  const obj = it.type==='attraction' ? ATTRACTIONS.find(x=>x.id===it.id)
    : it.type==='restaurant' ? RESTAURANTS.find(x=>x.id===it.id)
    : STAYS.find(x=>x.id===it.id);
  if(!obj) return '';
  const name = it.type==='attraction' ? tr(obj.name) : obj.name;
  const tag = it.essential ? `<span class="tag-essential">${t('heritage.essentialTag')}</span>` : `<span class="tag-optional">${t('heritage.optionalTag')}</span>`;
  return `<div class="itinerary-row">
    <div class="it-time-col"><span class="it-time">${it.time}</span>${it.travel?`<span class="it-travel">${t('heritage.travelLabel')}: ${tr(it.travel)}</span>`:''}</div>
    <div class="it-body">
      <div class="it-head"><a href="#${it.type}/${it.id}">${name}</a>${tag}</div>
      ${it.visit?`<div class="muted" style="font-size:12px">${t('heritage.visitLabel')}: ${tr(it.visit)}</div>`:''}
    </div>
  </div>`;
}
function checkinButtonHtml(attractionId){
  if(isVisited(attractionId)){
    const ts = heritageState.visited[attractionId];
    return `<div class="checkin-row"><span class="checkin-done">${t('heritage.checkinDoneBtn')}</span><span class="muted" style="font-size:11px">${formatTs(ts)}</span></div>`;
  }
  return `<div class="checkin-row"><button class="btn btn-primary btn-sm nfc-btn" data-attraction="${attractionId}">${t('heritage.checkinBtn')}</button></div>`;
}

/* ---------------- flexible "your selected destinations" + alternatives ---------------- */
function selectedStopRowHtml(a, journeyId, isActive, alternatives){
  const d = ATTRACTION_DETAILS[a.id] || {};
  const price = (d.ticketTypes && d.ticketTypes[0]) ? (d.ticketTypes[0].price===0 ? '-' : vnd(d.ticketTypes[0].price)) : '';
  const visited = isVisited(a.id);
  return `<div class="selected-stop-row">
    <div class="it-body" style="flex:1">
      <div class="it-head"><a href="#attraction/${a.id}">${tr(a.name)}</a><span class="tag-cat">${tr(ATTR_CATEGORY_LABELS[destinationCategory(a)])}</span></div>
      <div class="muted" style="font-size:12px">${a.duration}${price?' · '+price:''}</div>
      ${isActive ? checkinButtonHtml(a.id) : (visited ? `<div class="checkin-row"><span class="checkin-done">${t('heritage.checkinDoneBtn')}</span></div>` : '')}
    </div>
    <div class="selected-stop-actions">
      <button type="button" class="btn btn-ghost btn-sm replace-stop-btn" data-journey="${journeyId}" data-old="${a.id}">${t('heritage.replaceBtn')}</button>
      <button class="btn btn-ghost btn-sm remove-stop-btn" data-journey="${journeyId}" data-remove="${a.id}">${t('heritage.removeBtn')}</button>
    </div>
  </div>`;
}
function alternativeDestinationCardHtml(a, journeyId){
  const d = ATTRACTION_DETAILS[a.id] || {};
  const cat = destinationCategory(a);
  const freeLabel = CURRENT_LANG==='vi' ? 'Miễn phí' : CURRENT_LANG==='zh' ? '免费' : 'Free';
  const price = (d.ticketTypes && d.ticketTypes[0]) ? (d.ticketTypes[0].price===0 ? freeLabel : vnd(d.ticketTypes[0].price)) : t('exp.notAvailable');
  return `<div class="card alt-dest-card">
    <a href="#attraction/${a.id}" class="card-link">${cardArt(a.photo, a.icon, SUBREGIONS[a.sub].color)}</a>
    <div class="card-body">
      <span class="tag-cat">${tr(ATTR_CATEGORY_LABELS[cat])}</span>
      <a href="#attraction/${a.id}" class="card-link"><h3>${tr(a.name)}</h3></a>
      <p class="muted" style="font-size:13px">${SUBREGIONS[a.sub][CURRENT_LANG]||SUBREGIONS[a.sub].en}</p>
      <p class="muted" style="font-size:13px">${tr(a.desc)}</p>
      <p class="muted" style="font-size:12px">${t('heritage.visitLabel')}: ${a.duration}</p>
      ${ratingBlockBare(d.rating, d.reviewCount)}
    </div>
    <div class="card-foot">
      <span class="price">${price}</span>
      <button class="btn btn-primary btn-card add-stop-btn" data-journey="${journeyId}" data-add="${a.id}">${t('heritage.addToItineraryBtn')}</button>
    </div>
  </div>`;
}
function ratingBlockBare(rating, count){
  if(rating==null) return '';
  return `<p class="muted" style="font-size:12px">★ ${rating.toFixed(1)} (${count})</p>`;
}

function renderHeritageJourney(id){
  const j = getJourney(id);
  if(!j) return notFoundPage();
  const isSelected = heritageState.journey === id;
  const orderedIds = orderedSelectedStops(id);
  const progress = journeyProgress(id);
  const required = JOURNEY_REQUIRED[id];
  const atMax = orderedIds.length >= (JOURNEY_MAXSTOPS[id]||99);

  const dayBlocks = j.days.map(day=>`
    <div class="heritage-day">
      <h3>${tr(day.label)}</h3>
      <div class="itinerary-list">${day.items.map(itineraryItemHtml).join('')}</div>
    </div>`).join('');

  const allAttractions = orderedIds.map(aid=>ATTRACTIONS.find(x=>x.id===aid)).filter(Boolean);
  const alternatives = ATTRACTIONS.filter(a=>!orderedIds.includes(a.id));
  const selectedRows = allAttractions.map(a=>selectedStopRowHtml(a, id, isSelected, alternatives)).join('');
  const altCards = alternatives.map(a=>alternativeDestinationCardHtml(a, id)).join('');

  const stopNames = allAttractions.map(a=>tr(a.name));
  const directionsUrl = buildDirectionsUrl(stopNames);
  const nearby = nearbyServicesFor(orderedIds);
  const transportRows = transportSuggestionsFor(orderedIds);

  return `
  <section class="detail-hero" style="background-image:linear-gradient(180deg, rgba(15,46,43,.2), rgba(15,46,43,.88)), url('${j.cover}')">
    <div class="shell">
      <a href="#heritage" class="back-link">${t('heritage.backToHeritage')}</a>
      <div class="kicker kicker-onphoto">${t('heritage.levelLabel')} ${j.level} · ${tr(j.duration)}</div>
      <h1 class="hero-h1">${tr(j.name)}</h1>
      <p class="lead-onphoto">${tr(j.summary)}</p>
    </div>
  </section>
  <section class="section"><div class="shell">
    <div class="info-row"><span class="info-label">${t('heritage.requiredLabel')}</span><span class="info-value">${required} ${t('heritage.stopsLabel')}</span></div>

    <div class="heritage-journey-toolbar">
      ${isSelected
        ? `<span class="note illustrative">${t('heritage.selectedJourneyNote')}</span><button class="btn btn-secondary" id="hj-change-btn">${t('heritage.changeJourneyBtn')}</button>`
        : `<a class="btn btn-secondary" href="#hj-customize">${t('heritage.customizeBtn')}</a><button class="btn btn-primary" id="hj-select-btn">${t('heritage.startJourneyBtn')}</button>`}
    </div>

    <div class="heritage-progress">
      <div class="progress-label">${t('heritage.progressLabel')}: ${progress.visitedCount}/${progress.required} (${progress.pct}%)</div>
      <div class="progress-bar"><div class="progress-fill" style="width:${progress.pct}%"></div></div>
      ${!isSelected?`<p class="note illustrative" style="margin-top:4px">${t('heritage.startToCheckinNote')}</p>`:''}
    </div>

    <div class="detail-grid" style="margin-top:26px">
      <div class="detail-main">
        <h2>${t('heritage.demoItineraryTitle')}</h2>
        <p class="note illustrative">${t('heritage.demoItineraryNote')}</p>
        ${dayBlocks}

        <h2 id="hj-customize" style="margin-top:34px">${t('heritage.selectedStopsTitle')}</h2>
        <p class="muted">${t('heritage.selectedStopsNote')}</p>
        <div class="selected-stops-list">${selectedRows || `<p class="muted">-</p>`}</div>

        <h2 style="margin-top:34px">${t('heritage.altDestinationsTitle')}</h2>
        <p class="muted">${t('heritage.altDestinationsNote')}${atMax ? ' - '+t('heritage.maxStopsReached'):''}</p>
        <div class="grid grid-3">${altCards || `<p class="muted">-</p>`}</div>

        <h2 style="margin-top:34px">${t('heritage.transportSuggTitle')}</h2>
        ${transportRows.length ? `<table class="price-table transport-leg-table">
          <thead><tr><th>${t('transport.pickupLabel')}</th><th>${t('transport.destinationLabel')}</th><th>${t('transport.distanceLabel')}</th><th>${t('transport.vehicleCategoryLabel')}</th><th>${t('transport.estFareLabel')}</th></tr></thead>
          <tbody>${transportRows.map(r=>{
            const low = Math.min(...r.fares.map(f=>f.low)), high = Math.max(...r.fares.map(f=>f.high));
            return `<tr><td>${tr(r.from.name)}</td><td>${tr(r.to.name)}</td><td>~${r.dist.toFixed(1)} km</td><td>${tr(VEHICLE_CATEGORY_LABELS[r.cat])}</td><td class="price-cell"><a href="#transport/${r.from.id}|${r.to.id}">${vnd(low)}–${vnd(high)}</a></td></tr>`;
          }).join('')}</tbody></table>` : `<p class="muted">-</p>`}
        <p class="note illustrative">${t('transport.estimateDisclaimer')}</p>

        <h2 style="margin-top:34px">${t('heritage.nearbyFoodTitle')}</h2>
        <div class="grid grid-3">${nearby.restaurants.map(restaurantCard).join('') || '<p class="muted">-</p>'}</div>
        <h2 style="margin-top:34px">${t('heritage.nearbyStayTitle')}</h2>
        <div class="grid grid-3">${nearby.stays.map(s=>stayCard(s,'compact')).join('') || '<p class="muted">-</p>'}</div>
      </div>
      <aside class="detail-side">
        <div class="info-card">
          <h4 style="margin:0 0 6px">${t('heritage.budgetTitle')}</h4>
          <label class="budget-field">${t('heritage.budgetTravelers')}<input type="number" id="hj-travelers" min="1" value="2"></label>
          <div id="hj-budget-breakdown"></div>
        </div>
        <a class="btn btn-secondary" style="width:100%;text-align:center;justify-content:center;margin-top:14px" href="${directionsUrl}" target="_blank" rel="noopener">${t('heritage.directionsBtn')}</a>
        <a class="btn btn-secondary" style="width:100%;text-align:center;justify-content:center;margin-top:10px" href="#heritage-map">${t('heritage.mapLink')}</a>
        ${isSelected?`<a class="btn btn-secondary" style="width:100%;text-align:center;justify-content:center;margin-top:10px" href="#heritage-passport">${t('heritage.passportLink')}</a>`:''}
      </aside>
    </div>
  </div></section>`;
}
function renderBudgetBreakdown(journeyId){
  const travelersEl = document.getElementById('hj-travelers');
  const target = document.getElementById('hj-budget-breakdown');
  if(!travelersEl || !target) return;
  const travelers = Math.max(1, parseInt(travelersEl.value||'1',10));
  const b = computeHeritageBudget(journeyId, travelers);
  target.innerHTML = `
    <details class="budget-detail"><summary>${infoRow(t('heritage.budgetTickets'), vnd(b.tickets))}</summary><p class="muted" style="font-size:12px">${t('heritage.budgetBreakdownTicketsNote')}</p></details>
    <details class="budget-detail"><summary>${infoRow(t('heritage.budgetFood'), vnd(b.food))}</summary><p class="muted" style="font-size:12px">${t('heritage.budgetBreakdownFoodNote')}</p></details>
    <details class="budget-detail"><summary>${infoRow(t('heritage.budgetStay'), vnd(b.stay))}</summary><p class="muted" style="font-size:12px">${t('heritage.budgetBreakdownStayNote')}</p></details>
    <details class="budget-detail"><summary>${infoRow(t('heritage.budgetTransport'), vnd(b.transport))}</summary><p class="muted" style="font-size:12px">${t('heritage.budgetBreakdownTransportNote')}</p></details>
    <div class="booking-total" style="margin-top:8px"><span>${t('heritage.budgetTotal')}</span><strong>${vnd(b.total)}<br><span class="muted" style="font-weight:400;font-size:12px">${vnd(b.perPerson)}${t('heritage.budgetPerPerson')}</span></strong></div>
    <p class="note illustrative" style="margin-top:6px">${t('exp.estimatedPriceTag')}</p>`;
}
function showNfcToast(attId){
  const stamp = HERITAGE_STAMPS[attId];
  const el = document.createElement('div');
  el.className = 'nfc-toast';
  el.innerHTML = `<strong>${t('heritage.checkinToastTitle')}</strong><div class="muted">${stamp?tr(stamp):''}</div>`;
  document.body.appendChild(el);
  requestAnimationFrame(()=>el.classList.add('show'));
  setTimeout(()=>{ el.classList.remove('show'); setTimeout(()=>el.remove(), 400); }, 2600);
}
function bindHeritageJourneyEvents(id){
  const selectBtn = document.getElementById('hj-select-btn');
  if(selectBtn) selectBtn.addEventListener('click', ()=>{
    heritageState.journey = id;
    setSelectedStops(id, getSelectedStops(id));
    render({keepScroll:true});
  });
  const changeBtn = document.getElementById('hj-change-btn');
  if(changeBtn) changeBtn.addEventListener('click', ()=>{ heritageState.journey=null; saveHeritageState(heritageState); location.hash = '#heritage'; });

  document.querySelectorAll('.nfc-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const attId = btn.dataset.attraction;
      if(isVisited(attId)) return;
      btn.disabled = true;
      btn.classList.add('nfc-scanning');
      btn.textContent = t('heritage.checkinScanningText');
      setTimeout(()=>{
        heritageState.visited = heritageState.visited || {};
        heritageState.visited[attId] = new Date().toISOString();
        saveHeritageState(heritageState);
        showNfcToast(attId);
        render({keepScroll:true});
      }, 1300);
    });
  });
  document.querySelectorAll('.add-stop-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const journeyId = btn.dataset.journey, attId = btn.dataset.add;
      const result = addStopToJourney(journeyId, attId);
      if(result==='max'){ window.alert(t('heritage.maxStopsReached')); return; }
      render({keepScroll:true});
    });
  });
  document.querySelectorAll('.remove-stop-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const journeyId = btn.dataset.journey, attId = btn.dataset.remove;
      openConfirmPopup(t('heritage.removeConfirm'), t('heritage.confirmYes'), t('heritage.confirmCancel'), ()=>{
        removeStopFromJourney(journeyId, attId);
        render({keepScroll:true});
      });
    });
  });
  document.querySelectorAll('.replace-stop-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const journeyId = btn.dataset.journey, oldId = btn.dataset.old;
      const ordered = orderedSelectedStops(journeyId);
      const alts = ATTRACTIONS.filter(a=>!ordered.includes(a.id));
      if(!alts.length) return;
      openPickerPopup(t('heritage.replaceBtn'), alts.map(alt=>({value:alt.id, label:tr(alt.name)})), (newId)=>{
        const delta = detourDeltaKm(ordered, oldId, newId);
        const oldName = tr(ATTRACTIONS.find(a=>a.id===oldId).name);
        const newName = tr(ATTRACTIONS.find(a=>a.id===newId).name);
        const template = delta > 8 ? t('heritage.detourWarning') : t('heritage.confirmReplace');
        const msg = template.replace('{old}',oldName).replace('{new}',newName).replace('{km}', Math.round(Math.abs(delta)));
        openConfirmPopup(msg, t('heritage.confirmYes'), t('heritage.confirmCancel'), ()=>{
          replaceStopInJourney(journeyId, oldId, newId);
          render({keepScroll:true});
        });
      });
    });
  });

  const t1 = document.getElementById('hj-travelers');
  if(t1) t1.addEventListener('input', ()=>renderBudgetBreakdown(id));
  renderBudgetBreakdown(id);
}

/* ---------------- passport ---------------- */
function renderHeritagePassport(){
  const j = heritageState.journey ? getJourney(heritageState.journey) : null;
  const allIds = Object.keys(HERITAGE_STAMPS);
  const progress = j ? journeyProgress(heritageState.journey) : null;
  const allComplete = !!(progress && progress.complete);

  const stampCards = allIds.map(id=>{
    const a = ATTRACTIONS.find(x=>x.id===id);
    const stamp = HERITAGE_STAMPS[id];
    const visited = isVisited(id);
    const ts = heritageState.visited[id];
    return `<div class="stamp-card ${visited?'collected':'uncollected'}">
      <div class="stamp-icon">${icon(a.icon)}</div>
      <h4>${tr(a.name)}</h4>
      <p class="muted" style="font-size:12px">${tr(stamp)}</p>
      ${visited ? `<p class="muted" style="font-size:11px">${t('heritage.checkinDateLabel')}: ${formatTs(ts)}</p>` : `<p class="muted" style="font-size:11px">${t('heritage.uncollectedLabel')}</p>`}
    </div>`;
  }).join('');

  return `
  <section class="section"><div class="shell">
    <a href="#heritage" class="back-link-dark">${t('heritage.backToHeritage')}</a>
    <div class="kicker">${t('heritage.passportTitle')}</div>
    <h1 style="font-size:32px">${t('heritage.passportTitle')}</h1>
    <p class="lead">${t('heritage.passportSub')}</p>
    ${!j ? `<p class="note illustrative">${t('heritage.noJourneySelected')}</p>` : `
      <div class="heritage-progress" style="max-width:440px">
        <div class="progress-label">${tr(j.name)}: ${progress.visitedCount}/${progress.required}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${progress.pct}%"></div></div>
      </div>
      ${allComplete ? `<div class="heritage-congrats">${t('heritage.congratsMessage')}</div>` : ''}
    `}
    <div class="grid grid-4" style="margin-top:24px">${stampCards}</div>
    <button class="btn btn-ghost" id="hp-reset-btn" style="margin-top:26px">${t('heritage.resetBtn')}</button>
  </div></section>`;
}
function bindHeritagePassportEvents(){
  const btn = document.getElementById('hp-reset-btn');
  if(btn) btn.addEventListener('click', ()=>{
    if(window.confirm(t('heritage.resetConfirm'))){
      heritageState = { journey:null, selectedStops:{}, visited:{}, reviews: heritageState.reviews||{}, helpful: heritageState.helpful||{}, staticHelpful: heritageState.staticHelpful||{} };
      saveHeritageState(heritageState);
      render({keepScroll:true});
    }
  });
}

/* ---------------- discovery map ---------------- */
function renderDiscoveryMapSvg(journeyId){
  const orderedIds = journeyId ? orderedSelectedStops(journeyId) : [];
  let routeLines = '';
  if(orderedIds.length>1){
    const pts = orderedIds.map(id=>ATTRACTIONS.find(a=>a.id===id)).filter(Boolean);
    const d = pts.map((p,i)=> (i===0?'M':'L') + p.mx + ' ' + p.my).join(' ');
    routeLines = `<path d="${d}" stroke="#F4623F" stroke-width="3" fill="none" stroke-dasharray="7 5" opacity=".85"/>`;
  }
  const pins = ATTRACTIONS.map(a=>{
    const visited = isVisited(a.id);
    const inJourney = orderedIds.includes(a.id);
    const color = visited ? '#1F9D6E' : (inJourney ? '#FFC53D' : '#9a9a90');
    return `<g class="map-pin" data-id="${a.id}" transform="translate(${a.mx},${a.my})" onmouseenter="showPin(event,'${a.id}')" onmouseleave="hidePin()">
      <circle r="8" fill="${color}" stroke="#FFFDF7" stroke-width="2"/>
      ${visited?`<text x="0" y="3" text-anchor="middle" font-size="9" fill="#fff" font-weight="800">✓</text>`:''}
    </g>`;
  }).join('');
  return `
  <div class="map-wrap">
    <svg class="map-svg" viewBox="0 0 800 520" id="map-svg">
      <path d="M150 90 C 60 160 60 260 140 330 C 70 380 70 450 160 480 L 300 500 C 380 470 420 420 400 360 C 460 400 560 400 600 340 C 660 300 660 220 600 170 C 560 110 470 90 400 130 C 340 80 220 60 150 90 Z" fill="#007566" opacity=".07"/>
      ${routeLines}
      ${pins}
    </svg>
    <div class="map-tooltip" id="map-tooltip"></div>
    <div class="map-legend">
      <span><span class="dot" style="background:#1F9D6E"></span>${t('heritage.legendVisited')}</span>
      <span><span class="dot" style="background:#9a9a90"></span>${t('heritage.legendUnvisited')}</span>
      <span><span class="dot" style="background:#FFC53D"></span>${t('heritage.legendCurrent')}</span>
    </div>
  </div>`;
}
function renderHeritageMap(){
  const allIds = Object.keys(HERITAGE_STAMPS);
  const visitedCount = allIds.filter(isVisited).length;
  const pct = Math.round(100*visitedCount/allIds.length);

  return `
  <section class="section"><div class="shell">
    <a href="#heritage" class="back-link-dark">${t('heritage.backToHeritage')}</a>
    <div class="kicker">${t('heritage.discoveryMapTitle')}</div>
    <h1 style="font-size:32px">${t('heritage.discoveryMapTitle')}</h1>
    <p class="lead">${t('heritage.discoveryMapSub')}</p>

    <div class="discovery-stats">
      <div><div class="stat-num" style="color:var(--color-primary-deep)">${visitedCount}/${allIds.length}</div><div class="stat-label">${t('heritage.completedCountLabel')}</div></div>
      <div><div class="stat-num" style="color:var(--color-primary-deep)">${pct}%</div><div class="stat-label">${t('heritage.completionPercentLabel')}</div></div>
      <div><div class="stat-num" style="color:var(--color-primary-deep)">${visitedCount}</div><div class="stat-label">${t('heritage.stampsCollectedLabel')}</div></div>
    </div>

    <div id="discovery-map-wrap">${renderDiscoveryMapSvg(heritageState.journey)}</div>

    <h3 style="margin-top:30px">${t('heritage.shareTitle')}</h3>
    <div class="heritage-share-row">
      <button class="btn btn-primary" id="hm-export-btn">${t('heritage.exportImageBtn')}</button>
      <button class="btn btn-secondary" id="hm-fb-btn">${t('heritage.shareFacebook')}</button>
      <button class="btn btn-secondary" id="hm-copy-btn">${t('heritage.copyLink')}</button>
    </div>
    <p class="note illustrative">${t('heritage.shareInstagramNote')}</p>
    <p class="note illustrative" id="hm-copy-note" style="display:none">${t('heritage.copyLinkDone')}</p>
    <p class="note illustrative" id="hm-export-note" style="display:none">${t('heritage.exportedNote')}</p>
  </div></section>`;
}
function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight){
  const words = text.split(' ');
  let line='', yy=y;
  words.forEach(w=>{
    const test = line+w+' ';
    if(ctx.measureText(test).width>maxWidth && line){ ctx.fillText(line, x, yy); line=w+' '; yy+=lineHeight; }
    else line = test;
  });
  ctx.fillText(line, x, yy);
}
function buildHeritageCanvas(){
  const canvas = document.createElement('canvas');
  canvas.width = 1080; canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FBF6EA'; ctx.fillRect(0,0,1080,1080);
  ctx.fillStyle = '#0F2E2B'; ctx.fillRect(0,0,1080,170);
  ctx.fillStyle = '#FFC53D'; ctx.font = '700 28px "Be Vietnam Pro", sans-serif'; ctx.fillText(t('heritage.bannerTitle'), 60, 68);
  ctx.fillStyle = '#ffffff'; ctx.font = '800 46px "Be Vietnam Pro", sans-serif'; ctx.fillText('HERITAGE FOOTPRINTS', 60, 130);

  const j = heritageState.journey ? getJourney(heritageState.journey) : null;
  const allIds = Object.keys(HERITAGE_STAMPS);
  const visitedCount = allIds.filter(isVisited).length;
  const pct = Math.round(100*visitedCount/allIds.length);

  ctx.fillStyle = '#2B2B28'; ctx.font = '600 28px "Be Vietnam Pro", sans-serif';
  ctx.fillText(j ? tr(j.name) : ln('Ninh Bình'), 60, 225);

  const mapX=60, mapY=260, mapW=560, mapH=420;
  ctx.fillStyle = '#FFFDF7'; ctx.fillRect(mapX,mapY,mapW,mapH);
  ctx.strokeStyle = '#E3D9C2'; ctx.lineWidth=2; ctx.strokeRect(mapX,mapY,mapW,mapH);
  ATTRACTIONS.forEach(a=>{
    const x = mapX + (a.mx/800)*mapW;
    const y = mapY + (a.my/520)*mapH;
    ctx.beginPath(); ctx.arc(x,y,10,0,Math.PI*2);
    ctx.fillStyle = isVisited(a.id) ? '#1F9D6E' : '#c7c0ab';
    ctx.fill();
    ctx.strokeStyle = '#FFFDF7'; ctx.lineWidth=2; ctx.stroke();
  });

  ctx.fillStyle = '#007566'; ctx.font='800 72px "Be Vietnam Pro", sans-serif';
  ctx.fillText(pct+'%', 680, 350);
  ctx.fillStyle = '#6B6B62'; ctx.font='500 22px "Be Vietnam Pro", sans-serif';
  ctx.fillText(t('heritage.completionPercentLabel'), 680, 385);
  ctx.fillStyle = '#0F2E2B'; ctx.font='800 42px "Be Vietnam Pro", sans-serif';
  ctx.fillText(visitedCount+'/'+allIds.length, 680, 450);
  ctx.fillStyle = '#6B6B62'; ctx.font='500 20px "Be Vietnam Pro", sans-serif';
  wrapCanvasText(ctx, t('heritage.completedCountLabel'), 680, 478, 320, 24);

  ctx.fillStyle = '#4F6D7A'; ctx.font='italic 600 26px "Be Vietnam Pro", sans-serif';
  wrapCanvasText(ctx, t('heritage.bannerTag'), 60, 740, 960, 34);

  ctx.fillStyle = '#9db8b0'; ctx.font='500 18px "Be Vietnam Pro", sans-serif';
  ctx.fillText('ninhbinh-project.example - academic place-branding prototype', 60, 1030);
  return canvas;
}
async function exportHeritageImage(){
  const btn = document.getElementById('hm-export-btn');
  const note = document.getElementById('hm-export-note');
  const showNote = (text)=>{ if(note){ note.textContent = text; note.style.display=''; } };
  if(btn){ btn.disabled = true; btn.dataset.origText = btn.dataset.origText || btn.textContent; btn.textContent = t('heritage.exportingText'); }
  try{
    const canvas = buildHeritageCanvas();
    canvas.toBlob(async (blob)=>{
      try{
        if(!blob) throw new Error('no-blob');
        let downloads = null;
        if(window.claude && typeof window.claude.use === 'function'){
          downloads = await window.claude.use('downloads');
        }
        if(!downloads){
          showNote(t('heritage.exportUnavailable'));
        } else {
          await downloads.save({ filename: 'dau-chan-di-san.png', data: blob });
          showNote(t('heritage.exportedNote'));
          setTimeout(()=>{ if(note) note.style.display='none'; }, 3500);
        }
      }catch(err){
        showNote(t('heritage.exportUnavailable'));
      }finally{
        if(btn){ btn.disabled = false; btn.textContent = btn.dataset.origText; }
      }
    }, 'image/png');
  }catch(err){
    showNote(t('heritage.exportUnavailable'));
    if(btn){ btn.disabled = false; btn.textContent = btn.dataset.origText; }
  }
}
function bindHeritageMapEvents(){
  const exportBtn = document.getElementById('hm-export-btn');
  if(exportBtn) exportBtn.addEventListener('click', exportHeritageImage);
  const fbBtn = document.getElementById('hm-fb-btn');
  if(fbBtn) fbBtn.addEventListener('click', ()=>{
    const shareUrl = encodeURIComponent(location.href);
    const quote = encodeURIComponent('Tôi đã hoàn thành hành trình Dấu Chân Di Sản tại Ninh Bình! Mỗi hành trình, một dấu ấn. Mỗi điểm đến, một câu chuyện.');
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${quote}`, '_blank', 'noopener');
  });
  const copyBtn = document.getElementById('hm-copy-btn');
  if(copyBtn) copyBtn.addEventListener('click', ()=>{
    const note = document.getElementById('hm-copy-note');
    const show = ()=>{ if(note){ note.style.display=''; setTimeout(()=>note.style.display='none', 2500); } };
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(show).catch(show);
    else show();
  });
}

/* ============================================================================
   DEMO REVIEWS & FEEDBACK (Part 4) - used on restaurant/stay/attraction pages.
   Submissions are stored only in this browser's localStorage and are clearly
   labeled as user-generated demo content, never presented as verified reviews.
   ============================================================================ */
function reviewKey(kind,id){ return kind+':'+id; }
function getDemoReviews(kind,id){ return (heritageState.reviews && heritageState.reviews[reviewKey(kind,id)]) || []; }
function addDemoReview(kind,id,{name,rating,text}){
  heritageState.reviews = heritageState.reviews || {};
  const key = reviewKey(kind,id);
  heritageState.reviews[key] = heritageState.reviews[key] || [];
  const safe = s => (s||'').toString().trim().slice(0,400);
  heritageState.reviews[key].unshift({
    id: key+':'+Date.now()+':'+Math.random().toString(36).slice(2,6),
    name: safe(name) || '-',
    rating: Math.min(5, Math.max(1, parseInt(rating,10)||5)),
    text: safe(text),
    ts: new Date().toISOString(),
    helpfulCount: 0,
  });
  saveHeritageState(heritageState);
}
function toggleHelpful(reviewId){
  heritageState.helpful = heritageState.helpful || {};
  heritageState.staticHelpful = heritageState.staticHelpful || {};
  const already = !!heritageState.helpful[reviewId];
  heritageState.helpful[reviewId] = !already;
  const delta = already ? -1 : 1;
  if(reviewId.startsWith('static:')){
    heritageState.staticHelpful[reviewId] = Math.max(0, (heritageState.staticHelpful[reviewId]||0) + delta);
  } else {
    Object.values(heritageState.reviews||{}).forEach(arr=>{
      const r = arr.find(x=>x.id===reviewId);
      if(r) r.helpfulCount = Math.max(0, (r.helpfulCount||0) + delta);
    });
  }
  saveHeritageState(heritageState);
}
function reviewCardHtml(r, isDemo){
  const voted = !!(heritageState.helpful && heritageState.helpful[r.id]);
  return `<div class="review-card">
    <div class="review-head"><strong>${r.name}</strong><span class="stars-mini">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span>${isDemo?`<span class="demo-review-tag">${t('review.demoReviewTag')}</span>`:''}</div>
    <p class="muted">${r.text}</p>
    <div class="review-foot"><button class="btn btn-ghost btn-sm helpful-btn" data-review="${r.id}">${voted?t('review.helpfulDone'):t('review.helpfulBtn')} (${r.helpfulCount||0})</button>${r.ts?`<span class="muted" style="font-size:11px">${formatTs(r.ts)}</span>`:''}</div>
  </div>`;
}
function externalReviewLinks(name, areaText){
  const q = encodeURIComponent(`${name} ${areaText||''} Ninh Binh`.trim());
  return [
    { label: t('review.viewOnGoogleMaps'), url: 'https://www.google.com/maps/search/?api=1&query='+q },
    { label: t('review.viewOnAgoda'), url: 'https://www.agoda.com/search?q='+q },
    { label: t('review.viewOnTraveloka'), url: 'https://www.traveloka.com/en-vn/search?q='+q },
  ];
}
function demoFeedbackSectionHtml(kind, itemId, displayName, areaText){
  const demoReviews = getDemoReviews(kind, itemId);
  const demoList = demoReviews.length ? `<div class="reviews-list">${demoReviews.map(r=>reviewCardHtml(r,true)).join('')}</div>` : `<p class="muted">${t('review.noDemoYet')}</p>`;
  const links = externalReviewLinks(displayName, areaText);
  return `
  <div class="demo-feedback-block">
    <h3>${t('review.demoReviewsTitle')}</h3>
    <p class="note illustrative">${t('review.demoReviewsNote')}</p>
    ${demoList}
    <form class="booking-form demo-review-form" id="review-form-${kind}-${itemId}" data-kind="${kind}" data-id="${itemId}">
      <label>${t('review.yourRatingLabel')}
        <div class="star-input" data-rating="0" role="radiogroup" aria-label="${t('review.yourRatingLabel')}">
          ${[1,2,3,4,5].map(n=>`<span class="star-input-star" data-value="${n}" role="radio" aria-checked="false" tabindex="0">★</span>`).join('')}
        </div>
        <input type="hidden" name="rating" value="0">
      </label>
      <label>${t('review.yourNameLabel')}<input type="text" name="name" required maxlength="60"></label>
      <label>${t('review.yourCommentLabel')}<textarea name="text" rows="5" required maxlength="400"></textarea></label>
      <button type="submit" class="btn btn-primary btn-compact" style="margin-top:8px">${t('review.submitReviewBtn')}</button>
    </form>
    <h4 style="margin-top:22px">${t('review.externalLinksTitle')}</h4>
    <p class="muted" style="font-size:13px">${t('review.externalLinksNote')}</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap">${links.map(l=>`<a class="btn btn-secondary" style="padding:8px 14px;font-size:13px" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join('')}</div>
  </div>`;
}
function bindDemoFeedbackEvents(kind, itemId){
  const form = document.getElementById(`review-form-${kind}-${itemId}`);
  if(form){
    const starWrap = form.querySelector('.star-input');
    const hiddenInput = form.querySelector('input[name="rating"]');
    const stars = starWrap ? Array.from(starWrap.querySelectorAll('.star-input-star')) : [];
    const paint = (n) => stars.forEach(s => s.classList.toggle('active', parseInt(s.dataset.value,10) <= n));
    if(starWrap){
      stars.forEach(star => {
        star.addEventListener('mouseenter', () => paint(parseInt(star.dataset.value,10)));
        star.addEventListener('click', () => {
          const v = parseInt(star.dataset.value,10);
          starWrap.dataset.rating = v;
          hiddenInput.value = v;
          stars.forEach(s => s.setAttribute('aria-checked', s.dataset.value===String(v) ? 'true' : 'false'));
          paint(v);
        });
        star.addEventListener('keydown', e => {
          if(e.key==='Enter' || e.key===' '){ e.preventDefault(); star.click(); }
        });
      });
      starWrap.addEventListener('mouseleave', () => paint(parseInt(starWrap.dataset.rating,10)||0));
    }
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const fd = new FormData(form);
      const rating = parseInt(fd.get('rating'),10);
      if(!rating){ if(starWrap) starWrap.classList.add('star-input-error'); return; }
      addDemoReview(kind, itemId, { name: fd.get('name'), rating, text: fd.get('text') });
      render({keepScroll:true});
    });
  }
  document.querySelectorAll('.helpful-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{ toggleHelpful(btn.dataset.review); render({keepScroll:true}); });
  });
}
