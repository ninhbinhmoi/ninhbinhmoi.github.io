/* ============================================================================
   DẤU CHÂN DI SẢN — HERITAGE FOOTPRINTS
   Journey data: 3 packages, digital stamps, reference coordinates.

   HERITAGE_GEO: publicly documented reference coordinates (approximate,
   for orientation — not survey-grade GPS) for each attraction already
   defined in ATTRACTIONS (data.js). Real locations, not fabricated.
   Used only as supporting metadata; on-screen positions still use the
   ATTRACTIONS[].mx/my pins already placed on the stylised province map,
   since the artifact sandbox cannot load remote map tiles (Leaflet/OSM).
   ============================================================================ */
const HERITAGE_GEO = {
  'trang-an':   { lat: 20.2578, lng: 105.9123 },
  'tam-coc':    { lat: 20.2135, lng: 105.9330 },
  'hang-mua':   { lat: 20.2042, lng: 105.9130 },
  'bai-dinh':   { lat: 20.2749, lng: 105.8691 },
  'hoa-lu':     { lat: 20.2924, lng: 105.9143 },
  'van-long':   { lat: 20.4139, lng: 105.8422 },
  'phu-day':    { lat: 20.3192, lng: 106.0564 },
  'den-tran':   { lat: 20.4350, lng: 106.1835 },
  'thinh-long': { lat: 19.9130, lng: 106.3180 },
  'tam-chuc':   { lat: 20.5433, lng: 105.8697 },
};

const HERITAGE_STAMPS = {
  'trang-an':   { vi: 'Dấu ấn di sản thiên nhiên',     en: 'Mark of Natural Heritage',        zh: '自然遗产印记' },
  'tam-coc':    { vi: 'Dấu ấn miền sông nước',         en: 'Mark of the Riverlands',          zh: '水乡印记' },
  'hang-mua':   { vi: 'Dấu ấn đỉnh vọng cảnh',         en: 'Mark of the Viewpoint Summit',    zh: '观景台印记' },
  'bai-dinh':   { vi: 'Dấu ấn tâm linh',               en: 'Mark of the Sacred Path',         zh: '心灵印记' },
  'hoa-lu':     { vi: 'Dấu ấn cố đô',                  en: 'Mark of the Ancient Capital',     zh: '古都印记' },
  'van-long':   { vi: 'Dấu ấn thiên nhiên hoang sơ',   en: 'Mark of the Wild Wetland',        zh: '原始湿地印记' },
  'phu-day':    { vi: 'Dấu ấn tín ngưỡng Mẫu',         en: 'Mark of Mother Goddess Worship',  zh: '母神信仰印记' },
  'den-tran':   { vi: 'Dấu ấn vương triều Trần',       en: 'Mark of the Trần Dynasty',        zh: '陈朝印记' },
  'thinh-long': { vi: 'Dấu ấn miền biển',              en: 'Mark of the Coastline',           zh: '海岸印记' },
  'tam-chuc':   { vi: 'Dấu ấn đại danh thắng',         en: 'Mark of the Grand Pagoda',        zh: '大名胜印记' },
};

/* Journey item types: 'note' (free text, no stamp), 'attraction' (has NFC
   check-in + stamp), 'restaurant', 'stay'. essential:true stops count
   toward "hành trình hoàn thành"; essential:false are optional add-ons. */
const JOURNEYS = [
  {
    id: 'level1', level: 1,
    name: { vi: 'CHẠM MIỀN DI SẢN', en: 'TOUCH THE HERITAGE LAND', zh: '初遇遗产之地' },
    duration: { vi: '1 ngày', en: '1 day', zh: '1天' },
    summary: {
      vi: 'Hành trình cô đọng trong ngày, chỉ gồm những điểm đến biểu tượng nhất của Ninh Bình — gọn nhẹ, không di chuyển xa.',
      en: 'A concise single-day journey covering only Ninh Bình\'s most iconic sites — light on travel, heavy on highlights.',
      zh: '一日精华行程，只涵盖宁平最具代表性的景点——行程紧凑，无需长途跋涉。',
    },
    cover: 'assets/photos/trang-an.jpg',
    days: [
      { label: { vi: 'Ngày 1', en: 'Day 1', zh: '第1天' }, items: [
        { type:'note', time:'07:30', text:{ vi:'Khởi hành từ TP. Ninh Bình, di chuyển về khu Tràng An', en:'Depart from Ninh Bình city toward the Tràng An area', zh:'从宁平市出发前往长安景区' } },
        { type:'attraction', id:'trang-an', time:'08:00', visit:{vi:'~3 giờ (thuyền)',en:'~3 hours (boat)',zh:'约3小时（乘船）'}, travel:null, essential:true },
        { type:'restaurant', id:'thang-long', time:'12:00', visit:{vi:'~1 giờ',en:'~1 hour',zh:'约1小时'}, travel:{vi:'~15 phút',en:'~15 min',zh:'约15分钟'}, essential:true },
        { type:'attraction', id:'hang-mua', time:'14:00', visit:{vi:'~1.5 giờ (leo núi)',en:'~1.5 hours (hike)',zh:'约1.5小时（登山）'}, travel:{vi:'~10 phút',en:'~10 min',zh:'约10分钟'}, essential:true },
        { type:'attraction', id:'tam-coc', time:'16:00', visit:{vi:'~1 giờ (thuyền, tuỳ chọn)',en:'~1 hour (boat, optional)',zh:'约1小时（乘船，可选）'}, travel:{vi:'~10 phút',en:'~10 min',zh:'约10分钟'}, essential:false },
        { type:'note', time:'18:00', text:{ vi:'Kết thúc hành trình, trở về TP. Ninh Bình', en:'End of journey, return to Ninh Bình city', zh:'行程结束，返回宁平市' } },
      ]},
    ],
  },
  {
    id: 'level2', level: 2,
    name: { vi: 'THEO DẤU DI SẢN', en: 'FOLLOW THE HERITAGE TRAIL', zh: '追寻遗产足迹' },
    duration: { vi: '2 ngày 1 đêm', en: '2 days, 1 night', zh: '2天1夜' },
    summary: {
      vi: 'Hành trình trọn vẹn hơn qua cụm di sản Hoa Lư và vùng đất thiêng Gia Viễn, có nghỉ đêm và ẩm thực địa phương.',
      en: 'A fuller journey through the Hoa Lư heritage cluster and the sacred Gia Viễn area, with an overnight stay and local dining.',
      zh: '更完整地游览华闾文化遗产群与嘉远圣地，含过夜住宿与本地美食。',
    },
    cover: 'assets/photos/tam-coc.jpg',
    days: [
      { label: { vi: 'Ngày 1', en: 'Day 1', zh: '第1天' }, items: [
        { type:'note', time:'07:30', text:{ vi:'Khởi hành, di chuyển về khu Tràng An – Tam Cốc', en:'Depart toward the Tràng An – Tam Cốc area', zh:'出发前往长安-三谷景区' } },
        { type:'attraction', id:'trang-an', time:'08:00', visit:{vi:'~3 giờ (thuyền)',en:'~3 hours (boat)',zh:'约3小时（乘船）'}, travel:null, essential:true },
        { type:'restaurant', id:'thang-long', time:'12:00', visit:{vi:'~1 giờ',en:'~1 hour',zh:'约1小时'}, travel:{vi:'~15 phút',en:'~15 min',zh:'约15分钟'}, essential:true },
        { type:'attraction', id:'tam-coc', time:'13:30', visit:{vi:'~1.5 giờ (thuyền)',en:'~1.5 hours (boat)',zh:'约1.5小时（乘船）'}, travel:{vi:'~10 phút',en:'~10 min',zh:'约10分钟'}, essential:true },
        { type:'attraction', id:'hang-mua', time:'16:00', visit:{vi:'~1.5 giờ, ngắm hoàng hôn',en:'~1.5 hours, sunset view',zh:'约1.5小时，观日落'}, travel:{vi:'~10 phút',en:'~10 min',zh:'约10分钟'}, essential:false },
        { type:'stay', id:'tam-coc-garden', time:'19:00', visit:null, travel:{vi:'~10 phút',en:'~10 min',zh:'约10分钟'}, essential:true },
      ]},
      { label: { vi:'Ngày 2', en:'Day 2', zh:'第2天' }, items: [
        { type:'attraction', id:'hoa-lu', time:'08:00', visit:{vi:'~1.5 giờ',en:'~1.5 hours',zh:'约1.5小时'}, travel:{vi:'~15 phút từ chỗ nghỉ',en:'~15 min from the stay',zh:'距住宿约15分钟'}, essential:true },
        { type:'attraction', id:'bai-dinh', time:'10:30', visit:{vi:'~2 giờ',en:'~2 hours',zh:'约2小时'}, travel:{vi:'~20 phút',en:'~20 min',zh:'约20分钟'}, essential:true },
        { type:'restaurant', id:'hoang-cuisine', time:'13:00', visit:{vi:'~1 giờ',en:'~1 hour',zh:'约1小时'}, travel:{vi:'~10 phút',en:'~10 min',zh:'约10分钟'}, essential:true },
        { type:'attraction', id:'van-long', time:'15:00', visit:{vi:'~1.5 giờ (thuyền ngắm voọc)',en:'~1.5 hours (boat, langur spotting)',zh:'约1.5小时（乘船观叶猴）'}, travel:{vi:'~25 phút',en:'~25 min',zh:'约25分钟'}, essential:false },
        { type:'note', time:'17:30', text:{ vi:'Kết thúc hành trình, trở về', en:'End of journey, return', zh:'行程结束，返程' } },
      ]},
    ],
  },
  {
    id: 'level3', level: 3,
    name: { vi: 'TRỌN VẸN MIỀN DI SẢN', en: 'THE COMPLETE HERITAGE LAND', zh: '完整遗产之旅' },
    duration: { vi: '3 ngày 2 đêm', en: '3 days, 2 nights', zh: '3天2夜' },
    summary: {
      vi: 'Hành trình đầy đủ nhất, trải khắp ba vùng văn hoá của tỉnh Ninh Bình mới — di sản Hoa Lư, miền đất thiêng Gia Viễn – Tam Chúc, và vùng Thiên Trường – Phủ Dầy của Nam Định cũ.',
      en: 'The most complete journey, spanning all three cultural sub-regions of the new Ninh Bình — the Hoa Lư heritage cluster, the sacred Gia Viễn – Tam Chúc area, and the Thiên Trường – Phủ Dầy area of former Nam Định.',
      zh: '最完整的行程，横跨新宁平省三大文化区域——华闾遗产群、嘉远-三祝圣地，以及原南定省的天长-府夜地区。',
    },
    cover: 'assets/photos/hang-mua.jpg',
    days: [
      { label: { vi:'Ngày 1 — Cụm Hoa Lư', en:'Day 1 — Hoa Lư cluster', zh:'第1天—华闾群' }, items: [
        { type:'note', time:'07:30', text:{ vi:'Khởi hành, di chuyển về khu Tràng An', en:'Depart toward the Tràng An area', zh:'出发前往长安景区' } },
        { type:'attraction', id:'trang-an', time:'08:00', visit:{vi:'~3 giờ (thuyền)',en:'~3 hours (boat)',zh:'约3小时（乘船）'}, travel:null, essential:true },
        { type:'restaurant', id:'thang-long', time:'12:00', visit:{vi:'~1 giờ',en:'~1 hour',zh:'约1小时'}, travel:{vi:'~15 phút',en:'~15 min',zh:'约15分钟'}, essential:true },
        { type:'attraction', id:'tam-coc', time:'13:30', visit:{vi:'~1.5 giờ (thuyền)',en:'~1.5 hours (boat)',zh:'约1.5小时（乘船）'}, travel:{vi:'~10 phút',en:'~10 min',zh:'约10分钟'}, essential:true },
        { type:'attraction', id:'hang-mua', time:'16:00', visit:{vi:'~1.5 giờ',en:'~1.5 hours',zh:'约1.5小时'}, travel:{vi:'~10 phút',en:'~10 min',zh:'约10分钟'}, essential:true },
        { type:'stay', id:'emeralda-tamcoc', time:'19:00', visit:null, travel:{vi:'~10 phút',en:'~10 min',zh:'约10分钟'}, essential:true },
      ]},
      { label: { vi:'Ngày 2 — Gia Viễn & Hà Nam', en:'Day 2 — Gia Viễn & Hà Nam', zh:'第2天—嘉远与河南' }, items: [
        { type:'attraction', id:'hoa-lu', time:'08:00', visit:{vi:'~1.5 giờ',en:'~1.5 hours',zh:'约1.5小时'}, travel:{vi:'~15 phút',en:'~15 min',zh:'约15分钟'}, essential:true },
        { type:'attraction', id:'bai-dinh', time:'10:30', visit:{vi:'~2 giờ',en:'~2 hours',zh:'约2小时'}, travel:{vi:'~20 phút',en:'~20 min',zh:'约20分钟'}, essential:true },
        { type:'restaurant', id:'hoang-cuisine', time:'13:00', visit:{vi:'~1 giờ',en:'~1 hour',zh:'约1小时'}, travel:{vi:'~10 phút',en:'~10 min',zh:'约10分钟'}, essential:true },
        { type:'attraction', id:'van-long', time:'14:30', visit:{vi:'~1.5 giờ (thuyền)',en:'~1.5 hours (boat)',zh:'约1.5小时（乘船）'}, travel:{vi:'~25 phút',en:'~25 min',zh:'约25分钟'}, essential:false },
        { type:'attraction', id:'tam-chuc', time:'16:30', visit:{vi:'~2 giờ',en:'~2 hours',zh:'约2小时'}, travel:{vi:'~45 phút sang Hà Nam',en:'~45 min into Hà Nam',zh:'前往河南约45分钟'}, essential:true },
        { type:'stay', id:'muong-thanh-hanam', time:'19:30', visit:null, travel:{vi:'~20 phút',en:'~20 min',zh:'约20分钟'}, essential:true },
      ]},
      { label: { vi:'Ngày 3 — Nam Định', en:'Day 3 — Nam Định', zh:'第3天—南定' }, items: [
        { type:'note', time:'07:30', text:{ vi:'Khởi hành sang Nam Định', en:'Depart toward Nam Định', zh:'出发前往南定' } },
        { type:'attraction', id:'phu-day', time:'09:30', visit:{vi:'~1 giờ',en:'~1 hour',zh:'约1小时'}, travel:{vi:'~1 giờ',en:'~1 hour',zh:'约1小时'}, essential:true },
        { type:'attraction', id:'den-tran', time:'11:30', visit:{vi:'~1 giờ',en:'~1 hour',zh:'约1小时'}, travel:{vi:'~30 phút',en:'~30 min',zh:'约30分钟'}, essential:true },
        { type:'restaurant', id:'pho-van-cu', time:'13:00', visit:{vi:'~45 phút',en:'~45 min',zh:'约45分钟'}, travel:{vi:'~15 phút',en:'~15 min',zh:'约15分钟'}, essential:false },
        { type:'attraction', id:'thinh-long', time:'14:30', visit:{vi:'~1.5 giờ (tuỳ chọn, khá xa)',en:'~1.5 hours (optional, further out)',zh:'约1.5小时（可选，距离较远）'}, travel:{vi:'~1 giờ',en:'~1 hour',zh:'约1小时'}, essential:false },
        { type:'note', time:'17:30', text:{ vi:'Kết thúc hành trình 3 ngày, trở về', en:'End of the 3-day journey, return', zh:'3天行程结束，返程' } },
      ]},
    ],
  },
];

// Flexible completion: visitors may check in ANY eligible destinations from
// the recommended database — completion is judged by COUNT, not by matching
// the suggested route. These are minimum completion thresholds per package.
const JOURNEY_REQUIRED = { level1: 4, level2: 5, level3: 6 };
// Soft cap on how many destinations a visitor can add to one package's
// customized itinerary (keeps the trip geographically reasonable).
const JOURNEY_MAXSTOPS = { level1: 7, level2: 9, level3: 13 };

function getJourney(id){ return JOURNEYS.find(j=>j.id===id); }
function journeyEssentialIds(journey){
  const ids = [];
  journey.days.forEach(d=>d.items.forEach(it=>{ if(it.type!=='note' && it.essential) ids.push(it.id); }));
  return [...new Set(ids)];
}
function journeyAllStopIds(journey){
  const ids = [];
  journey.days.forEach(d=>d.items.forEach(it=>{ if(it.type!=='note') ids.push(it.id); }));
  return [...new Set(ids)];
}
function journeyAttractionIds(journey){
  const ids = [];
  journey.days.forEach(d=>d.items.forEach(it=>{ if(it.type==='attraction') ids.push(it.id); }));
  return [...new Set(ids)];
}
