/* Ninh Bình prototype — booking flow: table/stay/ticket form render + submit handling.
   Depends on cards.js (vnd/infoRow/...) and pickers.js (bindDatePickers/openConfirmPopup/...).
   Loaded after those two, before app.js. */

/* ---------------- BOOKING PAGES (table / stay / ticket) ---------------- */
function renderBookingPage(kind, presetId){
  const titleKey = kind==='table' ? 'formTitleTable' : kind==='stay' ? 'formTitleStay' : 'formTitleTicket';
  const backHref = (kind==='table' && presetId) ? `#restaurant/${presetId}`
    : (kind==='stay' && presetId) ? `#stay/${presetId}`
    : (kind==='ticket' && presetId && ATTRACTIONS.some(a=>a.id===presetId)) ? `#attraction/${presetId}` : '#experience';

  let selectorHtml = '';
  if(kind==='table'){
    const opts = RESTAURANTS.map(r=>`<option value="${r.id}" ${presetId===r.id?'selected':''}>${ln(r.name)}</option>`).join('');
    selectorHtml = `<label>${t('book.selectRestaurant')}<select id="bk-item" required><option value="">-</option>${opts}</select></label>`;
  } else if(kind==='stay'){
    const opts = STAYS.map(s=>`<option value="${s.id}" ${presetId===s.id?'selected':''}>${ln(s.name)}</option>`).join('');
    selectorHtml = `<label>${t('book.selectStay')}<select id="bk-item" required><option value="">-</option>${opts}</select></label>`;
  } else {
    const opts = [...ATTRACTIONS, ...ENTERTAINMENT].filter(a=>ATTRACTION_DETAILS[a.id]).map(a=>`<option value="${a.id}" ${presetId===a.id?'selected':''}>${tr(a.name)}</option>`).join('');
    selectorHtml = `<label>${t('book.selectAttraction')}<select id="bk-item" required><option value="">-</option>${opts}</select></label>`;
  }

  const todayStr = new Date().toISOString().slice(0,10);
  const extraFieldsHtml = kind==='table' ? `
      <label>${t('book.dateLabel')}<input type="text" class="date-field" id="bk-date" data-min="${todayStr}" autocomplete="off" required><button type="button" class="field-icon-btn" aria-label="${t('book.pickDate')}">📅</button></label>
      <label>${t('book.timeLabel')}<input type="text" class="date-field time-field" id="bk-time" autocomplete="off" required><button type="button" class="field-icon-btn" aria-label="${t('book.pickTime')}">🕐</button></label>
      <label>${t('book.guestsLabel')}<input type="number" id="bk-guests" min="1" value="2" required></label>
    ` : kind==='stay' ? `
      <label>${t('book.checkinDateLabel')}<input type="text" class="date-field" id="bk-checkin" data-min="${todayStr}" autocomplete="off" required><button type="button" class="field-icon-btn" aria-label="${t('book.pickDate')}">📅</button></label>
      <label>${t('book.checkoutDateLabel')}<input type="text" class="date-field" id="bk-checkout" data-min="${todayStr}" autocomplete="off" required><button type="button" class="field-icon-btn" aria-label="${t('book.pickDate')}">📅</button></label>
      <label>${t('book.roomTypeLabel')}<select id="bk-room" required><option value="">-</option></select></label>
      <label>${t('book.guestsLabel')}<input type="number" id="bk-guests" min="1" value="2" required></label>
    ` : `
      <label>${t('book.dateLabel')}<input type="text" class="date-field" id="bk-date" data-min="${todayStr}" autocomplete="off" required><button type="button" class="field-icon-btn" aria-label="${t('book.pickDate')}">📅</button></label>
      <div class="ticket-qty-field">
        <span class="ticket-qty-field-label">${t('book.ticketTypeLabel')}</span>
        <div id="bk-ticket-qty-wrap" class="ticket-qty-wrap"></div>
      </div>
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
        <label>${t('book.phoneLabel')}<input type="tel" id="bk-phone" required></label>
        <label>${t('book.emailLabel')}<input type="email" id="bk-email"></label>
        <div class="booking-total" id="bk-total-row" style="display:none">
          <span>${t('book.estimatedTotalLabel')}</span><strong id="bk-total-value">0 ₫</strong>
        </div>
        <p class="form-error" id="bk-error" style="display:none">${t('book.requiredError')}</p>
        <button type="submit" class="btn btn-primary" style="margin-top:10px;align-self:flex-start">${t('book.reviewTitle')}</button>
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
  bindDatePickers();
  const itemSel = document.getElementById('bk-item');
  const roomSel = document.getElementById('bk-room');
  const ticketQtyWrap = document.getElementById('bk-ticket-qty-wrap');
  const totalRow = document.getElementById('bk-total-row');
  const totalValue = document.getElementById('bk-total-value');
  if(!itemSel) return;

  function ticketQtyRows(){
    return ticketQtyWrap ? Array.from(ticketQtyWrap.querySelectorAll('.ticket-qty-row')) : [];
  }
  function populateDependent(){
    if(kind==='stay' && roomSel){
      const d = STAY_DETAILS[itemSel.value];
      roomSel.innerHTML = '<option value="">-</option>' + (d ? d.rooms.map(r=>`<option value="${r.id}">${tr(r.name)} (${vnd(r.pricePerNight)}${t('exp.perNight2')})</option>`).join('') : '');
    }
    if(kind==='ticket' && ticketQtyWrap){
      const d = ATTRACTION_DETAILS[itemSel.value];
      ticketQtyWrap.innerHTML = d ? d.ticketTypes.map(tt=>`
        <div class="ticket-qty-row" data-tt="${tt.id}" data-price="${tt.price}">
          <div class="ticket-qty-info"><strong>${tr(tt.label)}</strong><span class="muted">${tt.price===0?'-':vnd(tt.price)}</span></div>
          <div class="qty-stepper">
            <button type="button" class="qty-btn" data-op="-1" aria-label="-">−</button>
            <span class="qty-val">0</span>
            <button type="button" class="qty-btn" data-op="1" aria-label="+">+</button>
          </div>
        </div>`).join('') : '';
      ticketQtyRows().forEach(row=>{
        const valEl = row.querySelector('.qty-val');
        row.querySelectorAll('.qty-btn').forEach(btn=>btn.addEventListener('click', ()=>{
          const op = parseInt(btn.dataset.op,10);
          const next = Math.max(0, parseInt(valEl.textContent,10) + op);
          valEl.textContent = next;
          computeTotal();
        }));
      });
    }
  }
  function computeTotal(){
    if(kind==='stay'){
      const d = STAY_DETAILS[itemSel.value];
      const room = d && roomSel && d.rooms.find(r=>r.id===roomSel.value);
      const ciEl = document.getElementById('bk-checkin'), coEl = document.getElementById('bk-checkout'), gEl = document.getElementById('bk-guests');
      const guests = parseInt((gEl&&gEl.value)||'0',10);
      if(room && ciEl.dataset.iso && coEl.dataset.iso){
        const nights = Math.max(1, Math.round((new Date(coEl.dataset.iso)-new Date(ciEl.dataset.iso))/86400000));
        const extraPerNight = Math.max(0, guests-2) * room.extraGuestFee;
        const total = nights*(room.pricePerNight+extraPerNight);
        if(totalRow){ totalRow.style.display=''; totalValue.textContent = `${vnd(total)} (${nights} ${t('book.nightsLabel')})`; }
        return total;
      }
    } else if(kind==='ticket'){
      const rows = ticketQtyRows();
      let totalQty = 0, total = 0;
      rows.forEach(row=>{
        const qty = parseInt(row.querySelector('.qty-val').textContent, 10) || 0;
        const price = parseFloat(row.dataset.price) || 0;
        totalQty += qty; total += qty*price;
      });
      if(totalQty>0){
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
  if(kind==='stay'){
    const ciEl = document.getElementById('bk-checkin'), coEl = document.getElementById('bk-checkout');
    if(ciEl && coEl) ciEl.addEventListener('input', ()=>{
      if(ciEl.dataset.iso) coEl.dataset.min = ciEl.dataset.iso;
      if(coEl.dataset.iso && coEl.dataset.iso <= ciEl.dataset.iso) clearDateField(coEl);
    });
  }
  if(roomSel) roomSel.addEventListener('change', computeTotal);
  computeTotal();

  const form = document.getElementById('booking-form');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const required = ['bk-item','bk-name','bk-phone'].concat(
      kind==='table' ? ['bk-date','bk-time','bk-guests'] :
      kind==='stay' ? ['bk-checkin','bk-checkout','bk-room','bk-guests'] :
      ['bk-date']
    );
    let ok = true;
    required.forEach(id=>{
      const el = document.getElementById(id);
      if(!el) return;
      if(el.classList.contains('time-field')){ if(!/^\d{2}:\d{2}$/.test(el.value)) ok=false; }
      else if(el.classList.contains('date-field')){ if(!el.dataset.iso) ok=false; }
      else if(!el.value) ok=false;
    });
    const totalTicketQty = kind==='ticket' ? ticketQtyRows().reduce((s,row)=>s+(parseInt(row.querySelector('.qty-val').textContent,10)||0),0) : null;
    if(kind==='ticket' && !totalTicketQty) ok = false;
    const err = document.getElementById('bk-error');
    if(!ok){ err.style.display=''; return; }
    err.style.display='none';

    const itemLabel = itemSel.options[itemSel.selectedIndex].text;
    const name = document.getElementById('bk-name').value;
    const phone = document.getElementById('bk-phone').value;
    const email = document.getElementById('bk-email').value;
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
      ticketQtyRows().forEach(row=>{
        const qty = parseInt(row.querySelector('.qty-val').textContent,10)||0;
        if(qty>0) lines.push(infoRow(row.querySelector('.ticket-qty-info strong').textContent, String(qty)));
      });
    }
    lines.push(infoRow(t('book.nameLabel'), name));
    lines.push(infoRow(t('book.phoneLabel'), phone));
    if(email) lines.push(infoRow(t('book.emailLabel'), email));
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
    form.querySelectorAll('.date-field:not(.time-field)').forEach(clearDateField);
    form.querySelectorAll('.time-field').forEach(clearTimeField);
    document.getElementById('booking-step-success').style.display='none';
    document.getElementById('booking-step-form').style.display='';
    if(totalRow) totalRow.style.display='none';
  });
}
