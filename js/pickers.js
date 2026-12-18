/* Ninh Bình prototype — date & time picker widgets, and the generic modal-popup system.
   Segmented masked text inputs (dd/MM/yyyy and HH:MM) + a day/month/year drill-down
   calendar, plus the shared confirm/picker modal used elsewhere (heritage.js).
   Loaded after cards.js, before booking.js/app.js/heritage.js. */

const DP_MONTHS = {
  vi: ['Tháng 1','Tháng 2','Tháng 3','Tháng 4','Tháng 5','Tháng 6','Tháng 7','Tháng 8','Tháng 9','Tháng 10','Tháng 11','Tháng 12'],
  en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  zh: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
};
const DP_WEEKDAYS = {
  vi: ['CN','T2','T3','T4','T5','T6','T7'],
  en: ['Su','Mo','Tu','We','Th','Fr','Sa'],
  zh: ['日','一','二','三','四','五','六'],
};

/* ---------------- generic segmented masked text input (shared engine) ----------------
   A masked field never lets the browser edit its text directly: every keystroke is
   intercepted, applied to a small per-segment state object kept on the input element
   itself, and the full skeleton (mnemonic letters/dashes + separators) is re-rendered.
   This is what makes the separators unselectable/untypeable and lets each segment
   auto-advance with its own "smart" digit rules. */
function segInit(inp, segments){
  inp._segments = segments;
  inp._segVal = {};
  segments.forEach(s=>{ inp._segVal[s.key] = ''; });
  inp._active = segments[0].key;
  inp._segSelected = true; // the active segment starts "selected" (highlighted, replace-on-type)
}
function segOffsets(inp){
  const offsets = {};
  let pos = 0;
  inp._segments.forEach((s,i)=>{
    offsets[s.key] = pos;
    pos += s.len;
    if(i < inp._segments.length-1) pos += 1; // 1-char separator
  });
  return offsets;
}
function segRenderText(inp, sep){
  return inp._segments.map(s => (inp._segVal[s.key]||'').padEnd(s.len, s.blank)).join(sep);
}
// Highlights the whole active segment (its full fixed width, digits or not) whenever
// it was just entered by click/arrow-navigation/backspace/auto-advance — so the next
// keystroke always starts a fresh value instead of appending to whatever was already
// there. Mid-entry (first digit typed, awaiting the second), the caret just trails
// the digits so far.
function segSetCaret(inp){
  const offs = segOffsets(inp);
  const seg = inp._segments.find(s=>s.key===inp._active);
  const start = offs[inp._active];
  try{
    if(inp._segSelected) inp.setSelectionRange(start, start+seg.len);
    else inp.setSelectionRange(start+(inp._segVal[inp._active]||'').length, start+(inp._segVal[inp._active]||'').length);
  }catch(e){ /* input not focused/attached yet */ }
}
// Maps a raw character index in the rendered text to the nearest EDITABLE segment —
// an index that falls on a separator snaps forward to the next segment, so a click
// or selection can never land "on" a "/" or ":".
function segForCharIndex(inp, idx){
  const offs = segOffsets(inp);
  for(const s of inp._segments){
    if(idx < offs[s.key] + s.len) return s.key;
  }
  return inp._segments[inp._segments.length-1].key;
}
// Backspace always clears a whole cluster: the active one if it still holds anything,
// otherwise the previous one (and moves there) — never just the last character, so a
// user backing up can't leave a half-edited segment behind.
function segBackspace(inp, order){
  const key = inp._active;
  if((inp._segVal[key]||'').length > 0){
    inp._segVal[key] = '';
  } else {
    const i = order.indexOf(key);
    if(i > 0){
      inp._active = order[i-1];
      inp._segVal[inp._active] = '';
    }
  }
  inp._segSelected = true;
}
function segArrow(inp, order, dir){
  const i = order.indexOf(inp._active);
  const ni = Math.min(order.length-1, Math.max(0, i+dir));
  inp._active = order[ni];
  inp._segSelected = true;
}
function bindSegmentedInput(inp, opts){
  // opts: {segments, order, onDigit(inp,ch), onRender(inp)}
  segInit(inp, opts.segments);
  opts.onRender(inp);
  inp.addEventListener('keydown', e=>{
    if(e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab' || e.key === 'Shift') return;
    if(e.key >= '0' && e.key <= '9'){
      e.preventDefault();
      // Re-entering an already-filled segment (click, arrow, or tab back into it)
      // leaves it "selected": the very next digit must replace it, not append to
      // stale digits — otherwise going back to fix an earlier segment silently
      // corrupts it (e.g. day "15" + typing "1" would become "151").
      if(inp._segSelected) inp._segVal[inp._active] = '';
      const activeBefore = inp._active;
      opts.onDigit(inp, e.key);
      inp._segSelected = (inp._active !== activeBefore);
      opts.onRender(inp);
      inp.dispatchEvent(new Event('input', {bubbles:true}));
    } else if(e.key === 'Backspace'){
      e.preventDefault();
      segBackspace(inp, opts.order);
      opts.onRender(inp);
      inp.dispatchEvent(new Event('input', {bubbles:true}));
    } else if(e.key === 'Delete'){
      e.preventDefault();
      inp._segVal[inp._active] = '';
      inp._segSelected = true;
      opts.onRender(inp);
      inp.dispatchEvent(new Event('input', {bubbles:true}));
    } else if(e.key === 'ArrowLeft'){
      e.preventDefault(); segArrow(inp, opts.order, -1); opts.onRender(inp);
    } else if(e.key === 'ArrowRight'){
      e.preventDefault(); segArrow(inp, opts.order, 1); opts.onRender(inp);
    } else {
      e.preventDefault();
    }
  });
  inp.addEventListener('mouseup', ()=>{
    inp._active = segForCharIndex(inp, inp.selectionStart);
    inp._segSelected = true;
    opts.onRender(inp);
  });
  inp.addEventListener('focus', ()=>{ inp._segSelected = true; opts.onRender(inp); });
}

/* ---------------- date mask (dd/MM/yyyy) ---------------- */
const DATE_SEGMENTS = [
  {key:'d', len:2, blank:'d'},
  {key:'m', len:2, blank:'M'},
  {key:'y', len:4, blank:'y'},
];
const DATE_ORDER = ['d','m','y'];
function dateAdvance(inp){
  const i = DATE_ORDER.indexOf(inp._active);
  if(i < DATE_ORDER.length-1) inp._active = DATE_ORDER[i+1];
}
// After either the day or the month segment is finalized, clamp the day down to fit
// the now-known month (30-day months; February is always 28, leap years included).
function dateReconcileDay(inp){
  if((inp._segVal.d||'').length < 2 || (inp._segVal.m||'').length < 2) return;
  let day = parseInt(inp._segVal.d, 10);
  const mm = parseInt(inp._segVal.m, 10);
  if(mm === 2){ if(day > 28) day = 28; }
  else if([4,6,9,11].includes(mm)){ if(day > 30) day = 30; }
  inp._segVal.d = String(day).padStart(2,'0');
}
function dateDigit(inp, ch){
  const key = inp._active;
  const v = inp._segVal[key] || '';
  if(key === 'd'){
    if(v.length === 0){
      if(ch >= '4' && ch <= '9'){ inp._segVal.d = '0'+ch; dateReconcileDay(inp); dateAdvance(inp); }
      else inp._segVal.d = ch;
    } else {
      let n = parseInt(v+ch, 10);
      if(v === '3' && n > 31) n = 31;
      if(n === 0) n = 1;
      inp._segVal.d = String(n).padStart(2,'0');
      dateReconcileDay(inp);
      dateAdvance(inp);
    }
  } else if(key === 'm'){
    if(v.length === 0){
      if(ch >= '2' && ch <= '9'){ inp._segVal.m = '0'+ch; dateReconcileDay(inp); dateAdvance(inp); }
      else inp._segVal.m = ch;
    } else {
      let n = parseInt(v+ch, 10);
      if(v === '1' && n > 12) n = 12;
      if(n === 0) n = 1;
      inp._segVal.m = String(n).padStart(2,'0');
      dateReconcileDay(inp);
      dateAdvance(inp);
    }
  } else { // year — plain 4-digit entry, no smart correction
    if(v.length < 4) inp._segVal.y = v + ch;
  }
}
function dateRender(inp){
  inp.value = segRenderText(inp, '/');
  segSetCaret(inp);
  const {d,m,y} = inp._segVal;
  inp.dataset.iso = (d.length===2 && m.length===2 && y.length===4) ? `${y}-${m}-${d}` : '';
}
function clearDateField(inp){
  if(!inp || !inp._segments) return;
  inp._segVal = {d:'', m:'', y:''};
  inp._active = 'd';
  inp._segSelected = true;
  dateRender(inp);
  inp.dispatchEvent(new Event('input', {bubbles:true}));
}
function setDateFieldFromIso(inp, iso){
  const [y,m,d] = iso.split('-');
  inp._segVal = {d, m, y};
  inp._active = 'y';
  inp._segSelected = true;
  dateRender(inp);
  inp.dispatchEvent(new Event('input', {bubbles:true}));
  inp.dispatchEvent(new Event('change', {bubbles:true}));
}

/* ---------------- time mask (HH:MM) ---------------- */
const TIME_SEGMENTS = [
  {key:'h', len:2, blank:'-'},
  {key:'m', len:2, blank:'-'},
];
const TIME_ORDER = ['h','m'];
function timeDigit(inp, ch){
  const key = inp._active;
  const v = inp._segVal[key] || '';
  if(key === 'h'){
    if(v.length === 0){
      if(ch >= '3' && ch <= '9'){ inp._segVal.h = '0'+ch; inp._active = 'm'; }
      else inp._segVal.h = ch;
    } else {
      let n = parseInt(v+ch, 10);
      if(v === '2'){ if(n === 24) n = 0; else if(n > 24) n = 23; }
      inp._segVal.h = String(n).padStart(2,'0');
      inp._active = 'm';
    }
  } else { // minute — always needs 2 digits: 60 -> 0, >60 -> 59
    if(v.length === 0){
      inp._segVal.m = ch;
    } else {
      let n = parseInt(v+ch, 10);
      if(n === 60) n = 0;
      else if(n > 60) n = 59;
      inp._segVal.m = String(n).padStart(2,'0');
    }
  }
}
function timeRender(inp){
  inp.value = segRenderText(inp, ':');
  segSetCaret(inp);
}
function clearTimeField(inp){
  if(!inp || !inp._segments) return;
  inp._segVal = {h:'', m:''};
  inp._active = 'h';
  inp._segSelected = true;
  timeRender(inp);
  inp.dispatchEvent(new Event('input', {bubbles:true}));
}

/* ---------------- popup positioning (shared by date & time popups) ---------------- */
function positionPicker(input, popEl){
  popEl = popEl || dpPopEl;
  const r = input.getBoundingClientRect();
  const popW = 272;
  let left = window.scrollX + r.left;
  const maxLeft = window.scrollX + document.documentElement.clientWidth - popW - 8;
  if(left > maxLeft) left = Math.max(window.scrollX+8, maxLeft);
  popEl.style.position = 'absolute';
  popEl.style.top = (window.scrollY + r.bottom + 6) + 'px';
  popEl.style.left = left + 'px';
}

/* ---------------- calendar popup: day grid <-> month grid <-> year grid ---------------- */
let dpActiveInput = null, dpViewY = null, dpViewM = null, dpPopEl = null, dpViewMode = 'day', dpYearBlockStart = null;
function closeDatePicker(){
  if(dpPopEl){ dpPopEl.remove(); dpPopEl = null; }
  document.removeEventListener('mousedown', dpOutsideClick, true);
  window.removeEventListener('resize', dpReposition);
  dpActiveInput = null;
  dpViewMode = 'day';
}
function dpOutsideClick(e){
  if(dpPopEl && !dpPopEl.contains(e.target) && e.target !== dpActiveInput) closeDatePicker();
}
function dpReposition(){ if(dpActiveInput) positionPicker(dpActiveInput); }
function openDatePicker(input){
  if(dpActiveInput === input){ closeDatePicker(); return; }
  closeDatePicker();
  dpActiveInput = input;
  const iso = input.dataset.iso || '';
  const base = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(iso+'T00:00:00') : new Date();
  dpViewY = base.getFullYear(); dpViewM = base.getMonth();
  dpViewMode = 'day';
  dpPopEl = document.createElement('div');
  dpPopEl.className = 'date-picker-pop';
  document.body.appendChild(dpPopEl);
  positionPicker(input);
  renderPicker(input);
  setTimeout(()=>{
    document.addEventListener('mousedown', dpOutsideClick, true);
    window.addEventListener('resize', dpReposition);
  }, 0);
}
function renderPicker(input){
  if(dpViewMode === 'month') return renderMonthGrid(input);
  if(dpViewMode === 'year') return renderYearGrid(input);
  return renderDayGrid(input);
}
function renderDayGrid(input){
  const months = DP_MONTHS[CURRENT_LANG] || DP_MONTHS.en;
  const weekdays = DP_WEEKDAYS[CURRENT_LANG] || DP_WEEKDAYS.en;
  const first = new Date(dpViewY, dpViewM, 1);
  const startDow = first.getDay();
  const daysInMonth = new Date(dpViewY, dpViewM+1, 0).getDate();
  const selected = input.dataset.iso || '';
  const todayStr = new Date().toISOString().slice(0,10);
  const minDate = input.dataset.min || '';
  let cells = '';
  for(let i=0;i<startDow;i++) cells += `<span class="dp-cell dp-empty"></span>`;
  for(let d=1; d<=daysInMonth; d++){
    const mm = String(dpViewM+1).padStart(2,'0'), dd = String(d).padStart(2,'0');
    const dateStr = `${dpViewY}-${mm}-${dd}`;
    const disabled = minDate && dateStr < minDate;
    const cls = ['dp-cell'];
    if(dateStr===selected) cls.push('dp-selected');
    if(dateStr===todayStr) cls.push('dp-today');
    if(disabled) cls.push('dp-disabled');
    cells += `<button type="button" class="${cls.join(' ')}" data-date="${dateStr}" ${disabled?'disabled':''}>${d}</button>`;
  }
  dpPopEl.innerHTML = `
    <div class="dp-head">
      <button type="button" class="dp-nav" data-dir="-1" aria-label="prev">‹</button>
      <button type="button" class="dp-head-title">${months[dpViewM]} ${dpViewY}</button>
      <button type="button" class="dp-nav" data-dir="1" aria-label="next">›</button>
    </div>
    <div class="dp-weekdays">${weekdays.map(w=>`<span>${w}</span>`).join('')}</div>
    <div class="dp-grid">${cells}</div>
  `;
  dpPopEl.querySelector('.dp-head-title').addEventListener('click', ()=>{
    dpViewMode = 'month';
    renderPicker(input);
  });
  dpPopEl.querySelectorAll('.dp-nav').forEach(b=>b.addEventListener('click', ()=>{
    const dir = parseInt(b.dataset.dir,10);
    dpViewM += dir;
    if(dpViewM<0){ dpViewM=11; dpViewY--; }
    if(dpViewM>11){ dpViewM=0; dpViewY++; }
    renderPicker(input);
  }));
  dpPopEl.querySelectorAll('.dp-cell:not(.dp-empty):not(.dp-disabled)').forEach(b=>b.addEventListener('click', ()=>{
    setDateFieldFromIso(input, b.dataset.date);
    closeDatePicker();
  }));
}
function renderMonthGrid(input){
  const months = DP_MONTHS[CURRENT_LANG] || DP_MONTHS.en;
  const cells = months.map((name,i)=>
    `<button type="button" class="dp-month-cell${i===dpViewM?' dp-selected':''}" data-m="${i}">${name}</button>`
  ).join('');
  dpPopEl.innerHTML = `
    <div class="dp-head">
      <button type="button" class="dp-nav" data-dir="-1" aria-label="prev">‹</button>
      <button type="button" class="dp-head-title">${dpViewY}</button>
      <button type="button" class="dp-nav" data-dir="1" aria-label="next">›</button>
    </div>
    <div class="dp-month-grid">${cells}</div>
  `;
  dpPopEl.querySelector('.dp-head-title').addEventListener('click', ()=>{
    dpYearBlockStart = Math.floor(dpViewY/12)*12;
    dpViewMode = 'year';
    renderPicker(input);
  });
  dpPopEl.querySelectorAll('.dp-nav').forEach(b=>b.addEventListener('click', ()=>{
    dpViewY += parseInt(b.dataset.dir,10);
    renderPicker(input);
  }));
  dpPopEl.querySelectorAll('.dp-month-cell').forEach(b=>b.addEventListener('click', ()=>{
    dpViewM = parseInt(b.dataset.m,10);
    dpViewMode = 'day';
    renderPicker(input);
  }));
}
function renderYearGrid(input){
  const start = dpYearBlockStart;
  const years = Array.from({length:12}, (_,i)=> start+i);
  const cells = years.map(y=>
    `<button type="button" class="dp-year-cell${y===dpViewY?' dp-selected':''}" data-y="${y}">${y}</button>`
  ).join('');
  dpPopEl.innerHTML = `
    <div class="dp-head">
      <button type="button" class="dp-nav" data-dir="-1" aria-label="prev">‹</button>
      <strong class="dp-head-title dp-head-static">${start}-${start+11}</strong>
      <button type="button" class="dp-nav" data-dir="1" aria-label="next">›</button>
    </div>
    <div class="dp-year-grid">${cells}</div>
  `;
  dpPopEl.querySelectorAll('.dp-nav').forEach(b=>b.addEventListener('click', ()=>{
    dpYearBlockStart += parseInt(b.dataset.dir,10)*12;
    renderPicker(input);
  }));
  dpPopEl.querySelectorAll('.dp-year-cell').forEach(b=>b.addEventListener('click', ()=>{
    dpViewY = parseInt(b.dataset.y,10);
    dpViewMode = 'month';
    renderPicker(input);
  }));
}

/* ---------------- generic centered modal popup (confirm / picker) ---------------- */
let __modalOverlay = null;
function modalEscHandler(e){ if(e.key==='Escape') closeModalPopup(); }
function closeModalPopup(){
  if(__modalOverlay){ __modalOverlay.remove(); __modalOverlay = null; }
  document.removeEventListener('keydown', modalEscHandler);
}
function openModalPopup(contentHtml, onMount){
  closeModalPopup();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `<div class="modal-pop" role="dialog">${contentHtml}</div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener('mousedown', e=>{ if(e.target===overlay) closeModalPopup(); });
  document.addEventListener('keydown', modalEscHandler);
  __modalOverlay = overlay;
  if(onMount) onMount(overlay.querySelector('.modal-pop'));
  return overlay;
}
function openConfirmPopup(message, confirmLabel, cancelLabel, onConfirm){
  openModalPopup(`
    <p class="modal-message">${message}</p>
    <div class="modal-actions">
      <button type="button" class="btn btn-secondary modal-cancel">${cancelLabel}</button>
      <button type="button" class="btn btn-primary modal-confirm">${confirmLabel}</button>
    </div>`,
    (pop)=>{
      pop.querySelector('.modal-cancel').addEventListener('click', closeModalPopup);
      pop.querySelector('.modal-confirm').addEventListener('click', ()=>{ closeModalPopup(); onConfirm(); });
    });
}
function openPickerPopup(title, items, onPick){
  openModalPopup(`
    <h4 class="modal-title">${title}</h4>
    <div class="modal-picker-list">${items.map(i=>`<button type="button" class="modal-picker-item" data-value="${i.value}">${i.label}</button>`).join('')}</div>`,
    (pop)=>{
      pop.querySelectorAll('.modal-picker-item').forEach(b=>b.addEventListener('click', ()=>{
        const v = b.dataset.value; closeModalPopup(); onPick(v);
      }));
    });
}

/* ---------------- time-of-day popup: scrollable hour/minute columns + confirm ---------------- */
let tpActiveInput = null, tpPopEl = null;
function closeTimePicker(){
  if(tpPopEl){ tpPopEl.remove(); tpPopEl = null; }
  document.removeEventListener('mousedown', tpOutsideClick, true);
  window.removeEventListener('resize', tpReposition);
  tpActiveInput = null;
}
function tpOutsideClick(e){
  if(tpPopEl && !tpPopEl.contains(e.target) && e.target !== tpActiveInput) closeTimePicker();
}
function tpReposition(){ if(tpActiveInput) positionPicker(tpActiveInput, tpPopEl); }
function openTimePicker(input){
  if(tpActiveInput === input){ closeTimePicker(); return; }
  closeTimePicker();
  tpActiveInput = input;
  tpPopEl = document.createElement('div');
  tpPopEl.className = 'date-picker-pop time-picker-pop';
  document.body.appendChild(tpPopEl);
  positionPicker(input, tpPopEl);

  const seg = input._segVal || {};
  let selH = /^\d{2}$/.test(seg.h||'') ? parseInt(seg.h,10) : null;
  let selM = /^\d{2}$/.test(seg.m||'') ? parseInt(seg.m,10) : null;

  const hours = Array.from({length:24}, (_,i)=>i);
  const mins = Array.from({length:60}, (_,i)=>i);
  tpPopEl.innerHTML = `<div class="tp-cols">
    <div class="tp-col">
      <div class="tp-col-label">${t('book.hourCol')}</div>
      <div class="tp-col-scroll" data-unit="h">${hours.map(h=>`<button type="button" class="tp-cell${h===selH?' tp-selected':''}" data-v="${h}">${String(h).padStart(2,'0')}</button>`).join('')}</div>
    </div>
    <div class="tp-col">
      <div class="tp-col-label">${t('book.minuteCol')}</div>
      <div class="tp-col-scroll" data-unit="m">${mins.map(mi=>`<button type="button" class="tp-cell${mi===selM?' tp-selected':''}" data-v="${mi}">${String(mi).padStart(2,'0')}</button>`).join('')}</div>
    </div>
  </div>
  <div class="tp-actions"><button type="button" class="tp-confirm">${t('book.confirmTime')}</button></div>`;

  function apply(){
    if(selH==null || selM==null) return;
    input._segVal = {h: String(selH).padStart(2,'0'), m: String(selM).padStart(2,'0')};
    input._active = 'm';
    input._segSelected = true;
    timeRender(input);
    input.dispatchEvent(new Event('input', {bubbles:true}));
    input.dispatchEvent(new Event('change', {bubbles:true}));
    closeTimePicker();
  }
  const hCol = tpPopEl.querySelector('[data-unit="h"]');
  const mCol = tpPopEl.querySelector('[data-unit="m"]');
  hCol.querySelectorAll('.tp-cell').forEach(b=>b.addEventListener('click', ()=>{
    selH = parseInt(b.dataset.v,10);
    hCol.querySelectorAll('.tp-cell').forEach(x=>x.classList.toggle('tp-selected', x===b));
  }));
  mCol.querySelectorAll('.tp-cell').forEach(b=>b.addEventListener('click', ()=>{
    selM = parseInt(b.dataset.v,10);
    mCol.querySelectorAll('.tp-cell').forEach(x=>x.classList.toggle('tp-selected', x===b));
  }));
  tpPopEl.querySelector('.tp-confirm').addEventListener('click', apply);
  const selectedH = hCol.querySelector('.tp-selected');
  if(selectedH) selectedH.scrollIntoView({block:'center'});
  const selectedM = mCol.querySelector('.tp-selected');
  if(selectedM) selectedM.scrollIntoView({block:'center'});
  setTimeout(()=>{
    document.addEventListener('mousedown', tpOutsideClick, true);
    window.addEventListener('resize', tpReposition);
  }, 0);
}

/* ---------------- wire everything up for the currently-rendered booking form ---------------- */
function bindDatePickers(){
  document.querySelectorAll('.date-field:not(.time-field)').forEach(inp=>{
    bindSegmentedInput(inp, {segments: DATE_SEGMENTS, order: DATE_ORDER, onDigit: dateDigit, onRender: dateRender});
  });
  document.querySelectorAll('.time-field').forEach(inp=>{
    bindSegmentedInput(inp, {segments: TIME_SEGMENTS, order: TIME_ORDER, onDigit: timeDigit, onRender: timeRender});
  });
  document.querySelectorAll('.field-icon-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const inp = btn.previousElementSibling;
      if(!inp) return;
      if(inp.classList.contains('time-field')) openTimePicker(inp);
      else if(inp.classList.contains('date-field')) openDatePicker(inp);
    });
  });
}
