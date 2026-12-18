/* Ninh Bình prototype — shared card renderers & detail-page helpers.
   Split out of app.js so each functional file stays short to read/maintain.
   Loaded after i18n.js/data.js, before pickers.js/booking.js/app.js. */

function storyCard(s){
  const initials = tr(s.name).split(/\s+/).filter(w=>/^[A-ZÀ-Ỹ]/.test(w)).slice(0,2).map(w=>w[0]).join('') || 'NB';
  const artHtml = s.photo
    ? `<div class="card-art card-art-photo"><img src="${s.photo}" alt="" loading="lazy"></div>`
    : `<div class="card-art card-art-photo card-art-empty"></div>`;
  return `<div class="card story-card" style="position:relative">
      ${artHtml}
      <div class="story-avatar story-avatar-sm" style="background:${s.avatarColor}">${initials}</div>
      <div class="card-body">
        <h3>${tr(s.name)}</h3>
        <p class="muted" style="font-weight:600">${tr(s.role)}</p>
        <p class="muted">${tr(s.excerpt)}</p>
      </div>
    </div>`;
}

/* ---------------- shared card renderers ---------------- */
// Forces a short button label onto two centered lines (e.g. "Đặt phòng" -> "Đặt<br>phòng").
// Falls back to the plain label when it has no word break to split on (e.g. Chinese, which
// has no spaces and wraps fine on its own if it ever needs to).
function twoLineLabel(label){
  const words = (label||'').trim().split(/\s+/);
  if(words.length < 2) return label;
  const mid = Math.ceil(words.length/2);
  return words.slice(0,mid).join(' ') + '<br>' + words.slice(mid).join(' ');
}
function cardArt(photo, iconName, color){
  if (photo) return `<div class="card-art card-art-photo"><img src="${photo}" alt="" loading="lazy"></div>`;
  return `<div class="card-art" style="background:${color}14;color:${color}">${icon(iconName)}</div>`;
}
function fromPrice(amountStr, suffix){
  // label (từ/起) and amount are separate elements so long amounts wrap without
  // pushing the card's book button onto a new line
  const label = t('exp.from');
  suffix = suffix || '';
  // Chinese word order puts the "starting from" marker after the amount, not before
  return CURRENT_LANG==='zh'
    ? `<span class="price-amount">${amountStr}${suffix}</span><span class="price-tag">${label}</span>`
    : `<span class="price-tag">${label}</span><span class="price-amount">${amountStr}${suffix}</span>`;
}
function shortTicketPrice(ticket){
  if(/^free entry/i.test(ticket)) return t('exp.freeEntry');
  const m = ticket.match(/^[\d.,]+\s*(VND|₫|đ)\.?/i);
  if(m) return fromPrice(m[0]);
  return ticket;
}
// variant: undefined/'default' (fit-content button, stay button 2-line centered) |
// 'homeFeatured' (equal fixed width across the mixed attraction/restaurant/stay/ent
// row on the homepage, every button single-line) | 'compact' (single-line button,
// stacked below the price — used for the narrow "nearby suggestions" lists).
function attractionCard(a, variant){
  const region = SUBREGIONS[a.sub];
  const btnCls = variant==='homeFeatured' ? 'btn btn-primary btn-card btn-equal-width' : 'btn btn-primary btn-card';
  return `<div class="card">
    <a href="#attraction/${a.id}" class="card-link">${cardArt(a.photo, a.icon, region.color)}</a>
    <div class="card-body">
      <a href="#attraction/${a.id}" class="card-link"><h3>${tr(a.name)}</h3></a>
      <p class="muted">${tr(a.desc)}</p>
    </div>
    <div class="card-foot">
      <span class="price">${shortTicketPrice(a.ticket)}</span>
      <a class="${btnCls}" href="#book-ticket/${a.id}">${t('exp.bookTicket')}</a>
    </div>
  </div>`;
}
function entertainmentCard(e, variant){
  const region = SUBREGIONS[e.sub];
  const bookable = !!ATTRACTION_DETAILS[e.id];
  const btnCls = variant==='homeFeatured' ? 'btn btn-primary btn-card btn-equal-width' : 'btn btn-primary btn-card';
  return `<div class="card">
    ${cardArt(e.photo, e.icon, region.color)}
    <div class="card-body">
      <h3>${tr(e.name)}</h3>
      <p class="muted">${tr(e.desc)}</p>
    </div>
    <div class="card-foot">
      <span class="price">${fromPrice(tr(e.priceFrom))}</span>
      ${bookable?`<a class="${btnCls}" href="#book-ticket/${e.id}">${t('exp.bookTicket')}</a>`:''}
    </div>
  </div>`;
}
function restaurantCard(r, variant){
  const region = SUBREGIONS[r.sub];
  const btnCls = variant==='homeFeatured' ? 'btn btn-primary btn-card btn-equal-width' : 'btn btn-primary btn-card';
  return `<div class="card">
    <a href="#restaurant/${r.id}" class="card-link">${cardArt(r.photo, 'fork', region.color)}</a>
    <div class="card-body">
      <a href="#restaurant/${r.id}" class="card-link"><h3>${ln(r.name)}</h3></a>
      <p class="muted">${tr(r.area)}</p>
      <p class="muted"><strong>${t('exp.specialty')}:</strong> ${tr(r.specialty)}</p>
    </div>
    <div class="card-foot">
      <span class="price">${'$'.repeat(r.priceLevel)}</span>
      <a class="${btnCls}" href="#book-table/${r.id}">${t('exp.bookTable')}</a>
    </div>
  </div>`;
}
function stayCard(s, variant){
  const region = SUBREGIONS[s.sub];
  const singleLine = variant==='homeFeatured' || variant==='compact';
  const label = singleLine ? t('exp.bookStay') : twoLineLabel(t('exp.bookStay'));
  const btnCls = 'btn btn-primary btn-card' + (variant==='homeFeatured' ? ' btn-equal-width' : (!singleLine ? ' btn-wrap-center' : ''));
  const footCls = variant==='compact' ? 'card-foot card-foot-stack' : 'card-foot';
  return `<div class="card">
    <a href="#stay/${s.id}" class="card-link">${cardArt(s.photo, 'bed', region.color)}</a>
    <div class="card-body">
      <a href="#stay/${s.id}" class="card-link"><h3>${ln(s.name)}</h3></a>
      <p class="muted">${tr(s.area)} · ★ ${s.stars}</p>
    </div>
    <div class="${footCls}">
      <span class="price">${fromPrice(s.priceFrom, t('exp.perNight'))}</span>
      <a class="${btnCls}" href="#book-stay/${s.id}">${label}</a>
    </div>
  </div>`;
}

/* ---------------- shared detail-page helpers ---------------- */
function vnd(n){ return Math.round(Number(n)).toLocaleString('vi-VN') + ' ₫'; }
function infoRow(label, value){
  return `<div class="info-row"><span class="info-label">${label}</span><span class="info-value${value?'':' muted'}">${value || t('exp.notAvailable')}</span></div>`;
}
function addressRow(address, mapQueryText, addressZh){
  const text = (CURRENT_LANG==='zh' && addressZh) ? addressZh : (ln(address) || t('exp.notAvailable'));
  return `<div class="info-row"><span class="info-label">${t('exp.addressLabel')}</span><span class="info-value">${text} - <a href="${mapLink(mapQueryText)}" target="_blank" rel="noopener">${t('exp.mapLinkLabel')}</a></span></div>`;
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
  return `<div class="shell stub-wrap"><h1>404</h1><p class="lead">-</p><a class="btn btn-primary" href="#experience">${t('exp.backToExperience')}</a></div>`;
}
