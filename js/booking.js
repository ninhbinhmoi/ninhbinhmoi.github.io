/* Ninh Bình prototype — booking flow: table/stay/ticket form render + submit handling.
   Depends on cards.js (vnd/infoRow/...) and pickers.js (bindDatePickers/openConfirmPopup/...).
   Loaded after those two, before app.js. */

/* Phone: the country code is a separate <select> (see PHONE_COUNTRY_CODES), so the number
   input itself only ever needs to hold digits - 7 to 11 of them covers real national numbers
   without being so wide it accepts junk. Any non-digit typed into it is stripped immediately
   (see bindBookingEvents), so this regex is really just a length/completeness check.
   Email: only checked when filled in (the field isn't required); standard local@domain.tld shape. */
const BOOKING_PHONE_RE = /^\d{7,11}$/;
const BOOKING_EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const PHONE_COUNTRY_CODES = [
  { code: '+84', flag: '🇻🇳' }, // Việt Nam (default)
  { code: '+1',  flag: '🇺🇸' },
  { code: '+44', flag: '🇬🇧' },
  { code: '+33', flag: '🇫🇷' },
  { code: '+49', flag: '🇩🇪' },
  { code: '+82', flag: '🇰🇷' },
  { code: '+81', flag: '🇯🇵' },
  { code: '+86', flag: '🇨🇳' },
  { code: '+65', flag: '🇸🇬' },
  { code: '+66', flag: '🇹🇭' },
  { code: '+61', flag: '🇦🇺' },
];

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
    <a href="${backHref}" class="back-link-dark">${t('book.backLink')}</a>
    <h1 style="font-size:30px;margin-top:8px">${t('exp.'+titleKey)}</h1>
    <p class="note illustrative">${t('book.demoNotice')}</p>

    <div id="booking-step-form" class="booking-card">
      <form id="booking-form" class="booking-form">
        ${selectorHtml}
        ${extraFieldsHtml}
        <label>${t('book.nameLabel')}<input type="text" id="bk-name" required></label>
        <label>${t('book.phoneLabel')}
          <div class="phone-field">
            <select id="bk-phone-cc" aria-label="${t('book.phoneCountryCode')}">${PHONE_COUNTRY_CODES.map(c=>`<option value="${c.code}" ${c.code==='+84'?'selected':''}>${c.flag} ${c.code}</option>`).join('')}</select>
            <input type="tel" id="bk-phone" inputmode="numeric" autocomplete="tel-national" required>
          </div>
          <span class="form-error" id="bk-phone-error" style="display:none"></span>
        </label>
        <label>${t('book.emailLabel')}
          <input type="email" id="bk-email">
          <span class="form-error" id="bk-email-error" style="display:none"></span>
        </label>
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

  // Live phone validation: the select already pins down the country code, so this field
  // should only ever hold digits. Any other character is stripped the instant it's typed,
  // with an immediate, visible reason why - rather than silently discarding it.
  const phoneEl = document.getElementById('bk-phone'), phoneErrEl = document.getElementById('bk-phone-error');
  if(phoneEl && phoneErrEl){
    phoneEl.addEventListener('input', ()=>{
      const raw = phoneEl.value, cleaned = raw.replace(/\D/g,'');
      if(raw !== cleaned){
        phoneEl.value = cleaned;
        phoneErrEl.textContent = t('book.phoneInvalidChar');
        phoneErrEl.style.display = '';
      } else if(cleaned && !BOOKING_PHONE_RE.test(cleaned)){
        phoneErrEl.textContent = t('book.phoneInvalidLength');
        phoneErrEl.style.display = '';
      } else {
        phoneErrEl.style.display = 'none';
      }
    });
  }
  const emailEl2 = document.getElementById('bk-email'), emailErrEl = document.getElementById('bk-email-error');
  if(emailEl2 && emailErrEl){
    emailEl2.addEventListener('input', ()=>{
      const v = emailEl2.value.trim();
      if(v && !BOOKING_EMAIL_RE.test(v)){
        emailErrEl.textContent = t('book.emailInvalidError');
        emailErrEl.style.display = '';
      } else {
        emailErrEl.style.display = 'none';
      }
    });
  }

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
      else if(id==='bk-phone'){
        const phoneOk = BOOKING_PHONE_RE.test(el.value.trim());
        if(!phoneOk) ok=false;
        const phoneErrEl = document.getElementById('bk-phone-error');
        if(phoneErrEl){
          phoneErrEl.textContent = t(el.value.trim() ? 'book.phoneInvalidLength' : 'book.requiredError');
          phoneErrEl.style.display = phoneOk ? 'none' : '';
        }
      }
      else if(!el.value) ok=false;
    });
    const emailEl = document.getElementById('bk-email');
    const emailOk = !emailEl || !emailEl.value || BOOKING_EMAIL_RE.test(emailEl.value.trim());
    if(!emailOk) ok = false;
    const emailErrEl = document.getElementById('bk-email-error');
    if(emailErrEl){ emailErrEl.textContent = t('book.emailInvalidError'); emailErrEl.style.display = emailOk ? 'none' : ''; }
    const totalTicketQty = kind==='ticket' ? ticketQtyRows().reduce((s,row)=>s+(parseInt(row.querySelector('.qty-val').textContent,10)||0),0) : null;
    if(kind==='ticket' && !totalTicketQty) ok = false;
    const err = document.getElementById('bk-error');
    if(!ok){ err.style.display=''; return; }
    err.style.display='none';

    const itemLabel = itemSel.options[itemSel.selectedIndex].text;
    const name = document.getElementById('bk-name').value;
    const phoneCc = document.getElementById('bk-phone-cc').value;
    const phone = `${phoneCc} ${document.getElementById('bk-phone').value}`;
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
