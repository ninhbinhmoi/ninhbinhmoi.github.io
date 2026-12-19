// Ninh Bình place-branding prototype — content data.
// REAL = researched from public sources (names/places are real).
// Prices, ratings, job listings and investment leads are ILLUSTRATIVE demo data unless noted otherwise.
// Map positions (mx,my) are approximate relative coordinates (0-1000 x 0-640) on the illustrated province map, not GPS.

// Colors reference the design-system tokens in css/base.css (--color-primary, --color-vermilion, --color-slate).
const SUBREGIONS = {
  ninhbinh: { vi: 'Vùng Ninh Bình cũ', en: 'Former Ninh Bình area', zh: '原宁平区域', color: '#007566' },
  namdinh:  { vi: 'Vùng Nam Định cũ', en: 'Former Nam Định area', zh: '原南定区域', color: '#F4623F' },
  hanam:    { vi: 'Vùng Hà Nam cũ', en: 'Former Hà Nam area', zh: '原河南区域', color: '#4F6D7A' },
};

const ATTRACTIONS = [
  {
    id: 'trang-an', sub: 'ninhbinh', icon: 'mountain', mx: 259, my: 320, photo: 'assets/photos/trang-an.jpg',
    name: { vi: 'Quần thể danh thắng Tràng An', en: 'Tràng An Landscape Complex', zh: '长安风景区' },
    desc: {
      vi: 'Di sản hỗn hợp UNESCO duy nhất của Đông Nam Á: hang xuyên thủy, sông uốn khúc giữa núi đá vôi, đền miếu cổ. Đi thuyền là cách trải nghiệm chính.',
      en: "Southeast Asia's only UNESCO mixed heritage site: water caves, a winding river through limestone karst, and ancient shrines. Best seen by rowing boat.",
      zh: '东南亚唯一的联合国教科文组织世界自然与文化双遗产，乘船穿行溶洞与石灰岩峰林之间。'
    },
    tags: ['unesco', 'boat', 'nature'], ticket: '250,000 ₫ / adult (boat tour)', duration: '3 hours', verified: true,
  },
  {
    id: 'tam-coc', sub: 'ninhbinh', icon: 'wave', mx: 280, my: 347, photo: 'assets/photos/tam-coc.jpg',
    name: { vi: 'Tam Cốc – Bích Động', en: 'Tam Cốc – Bích Động', zh: '三谷-碧洞' },
    desc: {
      vi: 'Sông Ngô Đồng uốn lượn giữa ruộng lúa và vách đá, thường được ví là "Hạ Long trên cạn". Mùa lúa chín (tháng 5–6) là đẹp nhất.',
      en: 'The Ngô Đồng River winds between rice paddies and limestone cliffs - often called "Hạ Long Bay on land." Best in the rice-ripening season (May–June).',
      zh: '吴桐河蜿蜒穿过稻田与石灰岩峭壁之间，被称为"陆上下龙湾"，5-6月稻田金黄时最美。'
    },
    tags: ['boat', 'nature', 'photo'], ticket: '120,000 ₫ / adult (boat tour)', duration: '2 hours', verified: true,
  },
  {
    id: 'hang-mua', sub: 'ninhbinh', icon: 'mountain', mx: 292, my: 356, photo: 'assets/photos/hang-mua.jpg',
    name: { vi: 'Hang Múa (đỉnh vọng cảnh)', en: 'Mua Cave viewpoint', zh: '舞洞观景台' },
    desc: {
      vi: 'Gần 500 bậc đá dẫn lên đỉnh núi, nhìn toàn cảnh Tam Cốc từ trên cao - điểm "check-in" nổi tiếng nhất Ninh Bình.',
      en: 'Nearly 500 stone steps lead to a mountaintop view over Tam Cốc - Ninh Bình\'s most famous viewpoint and photo spot.',
      zh: '近500级石阶通往山顶，可俯瞰三谷全景，是宁平最著名的打卡点。'
    },
    tags: ['hike', 'photo'], ticket: '100,000 ₫ / adult', duration: '1.5 hours', verified: true,
  },
  {
    id: 'bai-dinh', sub: 'ninhbinh', icon: 'temple', mx: 206, my: 307, photo: 'assets/photos/bai-dinh.jpg',
    name: { vi: 'Chùa Bái Đính', en: 'Bái Đính Pagoda', zh: '拜顶寺' },
    desc: {
      vi: 'Một trong những quần thể chùa lớn nhất Đông Nam Á, điểm hành hương quan trọng kết hợp với khu Tràng An.',
      en: 'One of Southeast Asia\'s largest pagoda complexes, a major pilgrimage site paired with the Tràng An area.',
      zh: '东南亚最大的佛教寺庙建筑群之一，是重要的朝圣地。'
    },
    tags: ['spiritual', 'pilgrimage'], ticket: 'Free entry · 30,000 ₫ electric cart', duration: '2–3 hours', verified: true,
  },
  {
    id: 'hoa-lu', sub: 'ninhbinh', icon: 'temple', mx: 280, my: 307, photo: 'assets/photos/hoa-lu.jpg',
    name: { vi: 'Cố đô Hoa Lư', en: 'Hoa Lư Ancient Capital', zh: '华闾古都' },
    desc: {
      vi: 'Kinh đô đầu tiên của nhà nước Đại Cồ Việt (năm 968), nơi vua Đinh Bộ Lĩnh dựng nghiệp giữa vòng núi đá tự nhiên.',
      en: "The first capital of Đại Cồ Việt (968 CE), where Emperor Đinh Bộ Lĩnh built his citadel inside a natural ring of limestone mountains.",
      zh: '968年大瞿越国第一个都城，丁部领皇帝在天然石灰岩山环中建都。'
    },
    tags: ['history', 'heritage'], ticket: 'Free entry', duration: '1.5 hours', verified: true,
  },
  {
    id: 'van-long', sub: 'ninhbinh', icon: 'leaf', mx: 187, my: 253, photo: 'assets/photos/van-long.jpg',
    name: { vi: 'Khu bảo tồn thiên nhiên Vân Long', en: 'Vân Long Nature Reserve', zh: '云龙自然保护区' },
    desc: {
      vi: 'Đầm lầy ngập nước lớn nhất đồng bằng Bắc Bộ, nơi trú ngụ của voọc mông trắng quý hiếm - chọn cho ai muốn tránh đông khách.',
      en: 'The largest wetland reserve in the northern delta, home to the rare Delacour\'s langur - a quieter alternative to the crowded sights.',
      zh: '北部三角洲最大的湿地保护区，是珍稀白臀叶猴的栖息地，游客较少，适合清静游览。'
    },
    tags: ['nature', 'wildlife', 'quiet'], ticket: '20,000 ₫ / adult + boat', duration: '2 hours', verified: true,
  },
  {
    id: 'phu-day', sub: 'namdinh', icon: 'temple', mx: 523, my: 278, photo: 'assets/photos/phu-day.jpg',
    name: { vi: 'Quần thể di tích Phủ Dầy', en: 'Phủ Dầy Relic Complex', zh: '普娃遗迹群' },
    desc: {
      vi: 'Trung tâm thờ Mẫu Liễu Hạnh - một trong những trung tâm tín ngưỡng thờ Mẫu quan trọng nhất Việt Nam, với lễ hội lớn vào tháng 3 âm lịch.',
      en: "The heart of Mother Goddess (Đạo Mẫu) worship in Vietnam, centered on Liễu Hạnh - with a major festival in the 3rd lunar month.",
      zh: '越南最重要的母道信仰中心之一，供奉柳杏圣母，农历三月有盛大庙会。'
    },
    tags: ['spiritual', 'festival'], ticket: 'Free entry', duration: '2 hours', verified: true,
  },
  {
    id: 'den-tran', sub: 'namdinh', icon: 'temple', mx: 558, my: 173, photo: 'assets/photos/den-tran.jpg',
    name: { vi: 'Đền Trần & Tháp Phổ Minh', en: 'Trần Temple & Phổ Minh Tower', zh: '陈朝祠与普明塔' },
    desc: {
      vi: 'Nơi thờ 14 vị vua nhà Trần, quê hương của một triều đại ba lần đánh thắng quân Nguyên Mông. Lễ khai ấn đầu năm thu hút hàng vạn người.',
      en: 'Honors the 14 kings of the Trần Dynasty, which repelled the Mongol invasions three times. Its early-year seal-opening ceremony draws huge crowds.',
      zh: '供奉陈朝十四位皇帝，纪念三次击退蒙古入侵的王朝，新年开印仪式吸引大量人群。'
    },
    tags: ['history', 'festival'], ticket: '20,000 ₫ / adult', duration: '1.5 hours', verified: true,
  },
  {
    id: 'thinh-long', sub: 'namdinh', icon: 'wave', mx: 613, my: 413, photo: 'assets/photos/thinh-long.jpg',
    name: { vi: 'Biển Thịnh Long', en: 'Thịnh Long Beach', zh: '盛隆海滩' },
    desc: {
      vi: 'Bãi biển mới nổi ở Hải Hậu với 3km cát mịn và rừng phi lao - lựa chọn nghỉ dưỡng ven biển cho cả gia đình.',
      en: '3km of soft sand and casuarina forest in Hải Hậu - an up-and-coming family beach getaway.',
      zh: '海后县新兴海滩，3公里细沙与木麻黄林，适合家庭海滨度假。'
    },
    tags: ['beach', 'family'], ticket: 'Free entry', duration: 'Half day', verified: true,
  },
  {
    id: 'tam-chuc', sub: 'hanam', icon: 'temple', mx: 224, my: 93, photo: 'assets/photos/tam-chuc.jpg',
    name: { vi: 'Chùa Tam Chúc', en: 'Tam Chúc Pagoda', zh: '三竹寺' },
    desc: {
      vi: 'Một trong những quần thể chùa lớn nhất thế giới, từng là nơi tổ chức Đại lễ Vesak Liên Hợp Quốc 2019. Có thuyền và xe điện tham quan hồ và núi.',
      en: "One of the world's largest pagoda complexes, host of UN Vesak Day 2019. Boats and electric cars tour the lake and surrounding mountains.",
      zh: '世界最大的佛教寺庙建筑群之一，曾举办2019年联合国卫塞节庆典，可乘船或电瓶车游览湖泊与群山。'
    },
    tags: ['spiritual', 'boat'], ticket: '300,000 ₫ / adult (full package)', duration: 'Half day', verified: true,
  },
];

const RESTAURANTS = [
  { id: 'thang-long', sub: 'ninhbinh', name: 'Thắng Long Restaurant', area: { vi: 'TP. Ninh Bình (trung tâm)', en: 'Ninh Bình city centre', zh: '宁平市中心' }, photo: 'assets/photos/food-thang-long.jpg',
    specialty: { vi: 'Dê núi nướng riềng mẻ', en: 'Grilled mountain goat with lemongrass', zh: '柠檬草烤山羊肉' }, priceLevel: 2, illustrative: true },
  { id: 'hoang-cuisine', sub: 'ninhbinh', name: 'Hoàng Cuisine', area: { vi: 'TP. Ninh Bình', en: 'Ninh Bình city', zh: '宁平市' }, photo: 'assets/photos/food-hoang-cuisine.jpg',
    specialty: { vi: 'Set dê núi nhiều món', en: 'Multi-course mountain goat set', zh: '山羊肉套餐' }, priceLevel: 2, illustrative: true },
  { id: 'cua-ba', sub: 'ninhbinh', name: 'Cửa Ba Restaurant', area: { vi: 'Trong khu du lịch Tràng An', en: 'Inside Tràng An eco-tourism area', zh: '长安生态旅游区内' }, photo: 'assets/photos/food-cua-ba.jpg',
    specialty: { vi: 'Dê tái chanh, cơm cháy', en: 'Rare lime goat, crispy rice', zh: '柠檬生羊肉、锅巴饭' }, priceLevel: 2, illustrative: true },
  { id: 'spice-garden', sub: 'ninhbinh', name: 'Spice Garden Tam Cốc', area: { vi: 'Bến thuyền Tam Cốc', en: 'Near the Tam Cốc pier', zh: '三谷码头附近' }, photo: 'assets/photos/food-spice-garden.jpg',
    specialty: { vi: 'Không gian vườn, món Việt đa dạng', en: 'Garden-style dining, varied Vietnamese menu', zh: '花园式用餐，越南菜多样' }, priceLevel: 2, illustrative: true },
  { id: 'trung-tuyet', sub: 'ninhbinh', name: 'Trung Tuyết Restaurant', area: { vi: 'TP. Ninh Bình', en: 'Ninh Bình city', zh: '宁平市' }, photo: 'assets/photos/food-trung-tuyet.jpg',
    specialty: { vi: 'Cơm cháy, ốc núi', en: 'Crispy rice, mountain snails', zh: '锅巴饭、山螺' }, priceLevel: 1, illustrative: true },
  { id: 'eel-vermicelli', sub: 'ninhbinh', name: "Bún Lươn Bà Phan (Mrs. Phan's Eel Vermicelli)", area: { vi: 'Trần Hưng Đạo, TP. Ninh Bình', en: 'Trần Hưng Đạo St., Ninh Bình city', zh: '陈兴道街，宁平市' }, photo: 'assets/photos/food-eel-vermicelli.jpg',
    specialty: { vi: 'Bún lươn, miến mọc', en: 'Eel vermicelli, mọc noodle soup', zh: '鳝鱼米线' }, priceLevel: 1, illustrative: true },
  { id: 'thuy-ta', sub: 'namdinh', name: 'Thủy Tạ Restaurant', area: { vi: 'Hồ Vị Xuyên, TP. Nam Định', en: 'Vị Xuyên Lake, Nam Định city', zh: '位川湖，南定市' }, photo: 'assets/photos/food-thuy-ta.jpg',
    specialty: { vi: 'Hải sản, món Bắc Bộ truyền thống', en: 'Seafood, traditional northern dishes', zh: '海鲜，传统北部菜' }, priceLevel: 2, illustrative: true },
  { id: 'pho-van-cu', sub: 'namdinh', name: 'Phở làng Vân Cù', area: { vi: 'Làng Vân Cù, Nam Trực', en: 'Vân Cù village, Nam Trực', zh: '云规村，南直' }, photo: 'assets/photos/food-pho-van-cu.jpg',
    specialty: { vi: 'Phở bò - quê hương của món phở', en: 'Beef phở - the village widely credited as phở\'s birthplace', zh: '牛肉河粉--被认为是河粉的发源地' }, priceLevel: 1, illustrative: true },
  { id: 'nam-thai', sub: 'namdinh', name: 'Nam Thái Restaurant', area: { vi: 'Phố Thái Bình, TP. Nam Định', en: 'Thái Bình St., Nam Định city', zh: '太平街，南定市' }, photo: 'assets/photos/food-nam-thai.jpg',
    specialty: { vi: 'Cỗ Bắc Bộ, món gia đình', en: 'Northern-style set banquets, family dishes', zh: '北部宴席菜' }, priceLevel: 2, illustrative: true },
  { id: 'banh-cuon-phu-ly', sub: 'hanam', name: 'Bánh Cuốn Phủ Lý (quán vỉa hè khu chợ)', area: { vi: 'TP. Phủ Lý', en: 'Phủ Lý city', zh: '普里市' }, photo: 'assets/photos/food-banh-cuon-phu-ly.jpg',
    specialty: { vi: 'Bánh cuốn chả nướng - đặc sản Hà Nam', en: 'Steamed rice-roll with grilled pork patties - a Hà Nam specialty', zh: '烤肉肠粉--河南特色小吃' }, priceLevel: 1, illustrative: true },
];

const STAYS = [
  { id: 'emeralda-tamcoc', sub: 'ninhbinh', name: 'Emeralda Resort Tam Cốc', type: 'resort', stars: 4.5, area: { vi: 'Hoa Lư', en: 'Hoa Lư', zh: '华闾' }, photo: 'assets/photos/stay-emeralda-tamcoc.jpg',
    priceFrom: '~2,100,000 ₫', illustrative: true },
  { id: 'emeralda-ninhbinh', sub: 'ninhbinh', name: 'Emeralda Resort Ninh Bình', type: 'resort', stars: 4, area: { vi: 'Gia Viễn, cạnh Vân Long', en: 'Gia Viễn, beside Vân Long reserve', zh: '嘉远，云龙保护区旁' }, photo: 'assets/photos/stay-emeralda-ninhbinh.jpg',
    priceFrom: '~1,800,000 ₫', illustrative: true },
  { id: 'tam-coc-garden', sub: 'ninhbinh', name: 'Tam Coc Garden', type: 'boutique', stars: 4, area: { vi: 'Tam Cốc', en: 'Tam Cốc', zh: '三谷' }, photo: 'assets/photos/stay-tam-coc-garden.jpg',
    priceFrom: '~1,400,000 ₫', illustrative: true },
  { id: 'hidden-charm', sub: 'ninhbinh', name: 'Ninh Binh Hidden Charm Hotel & Resort', type: 'hotel', stars: 4, area: { vi: 'TP. Ninh Bình', en: 'Ninh Bình city', zh: '宁平市' }, photo: 'assets/photos/stay-hidden-charm.jpg',
    priceFrom: '~1,100,000 ₫', illustrative: true },
  { id: 'tam-coc-serenity', sub: 'ninhbinh', name: 'Tam Coc Serenity Hotel & Bungalow', type: 'bungalow', stars: 3.5, area: { vi: 'Hoa Lư', en: 'Hoa Lư', zh: '华闾' }, photo: 'assets/photos/stay-tam-coc-serenity.jpg',
    priceFrom: '~750,000 ₫', illustrative: true },
  { id: 'trang-an-garden', sub: 'ninhbinh', name: 'Trang An Garden Resort', type: 'resort', stars: 3.5, area: { vi: 'Ninh Hải, Hoa Lư', en: 'Ninh Hải, Hoa Lư', zh: '宁海，华闾' }, photo: 'assets/photos/stay-trang-an-garden.jpg',
    priceFrom: '~900,000 ₫', illustrative: true },
  { id: 'friendly-homestay', sub: 'ninhbinh', name: 'Friendly Homestay Tam Cốc', type: 'homestay', stars: 4, area: { vi: 'Tam Cốc', en: 'Tam Cốc', zh: '三谷' }, photo: 'assets/photos/stay-friendly-homestay.jpg',
    priceFrom: '~350,000 ₫', illustrative: true },
  { id: 'nam-cuong', sub: 'namdinh', name: 'Nam Cường Nam Định Hotel', type: 'hotel', stars: 4, area: { vi: 'TP. Nam Định', en: 'Nam Định city', zh: '南定市' }, photo: 'assets/photos/stay-nam-cuong.jpg',
    priceFrom: '~900,000 ₫', illustrative: true },
  { id: 'tru-hilton-namdinh', sub: 'namdinh', name: 'Tru by Hilton Nam Định City Centre', type: 'hotel', stars: 4, area: { vi: 'Trung tâm TP. Nam Định', en: 'Nam Định city centre', zh: '南定市中心' }, photo: 'assets/photos/stay-tru-hilton-namdinh.jpg',
    priceFrom: '~1,200,000 ₫', illustrative: true },
  { id: 'muong-thanh-hanam', sub: 'hanam', name: 'Mường Thanh Luxury Hà Nam Hotel', type: 'hotel', stars: 4.5, area: { vi: 'TP. Phủ Lý', en: 'Phủ Lý city', zh: '普里市' }, photo: 'assets/photos/stay-muong-thanh-hanam.jpg',
    priceFrom: '~1,300,000 ₫', illustrative: true },
];

const PROVINCE_STATS = {
  mergedOn: '2025-07-01',
  areaKm2: 3942.62,
  population: 4412264,
  wards: 129, communes: 97,
  adminCenter: { vi: 'TP. Hoa Lư (trung tâm tỉnh)', en: 'Hoa Lư city (provincial centre)', zh: '华闾市（省行政中心）' },
  investmentH1_2025_VND: { vi: '57.65 nghìn tỷ ₫', en: '₫57.65 trillion', zh: '57.65万亿越南盾' },
  investmentH1_2025_USD: { vi: '~2,2 tỷ USD', en: '~US$2.2 billion', zh: '约22亿美元' },
  unesco: 'Tràng An',
  source: 'Resolution 202/2025/QH15; public reporting, 2025',
};

// Entertainment & activities — real cultural/outdoor activities paired with illustrative operator/price demo data.
const ENTERTAINMENT = [
  { id: 'boat-rowing', sub: 'ninhbinh', icon: 'wave', photo: 'assets/photos/ent-boat-rowing.jpg',
    name: { vi: 'Chèo thuyền tay Tam Cốc – Trường Yên', en: 'Hand-rowed boat trip, Tam Cốc – Trường Yên', zh: '三谷–长安手划船体验' },
    desc: { vi: 'Người chèo đò địa phương đưa khách len lỏi qua 3 hang đá, nhiều đoạn chèo bằng chân.', en: 'Local rowers (often using their feet) guide visitors through three limestone caves along the river.', zh: '当地船夫用脚划桨，带游客穿过三个石灰岩溶洞。' },
    priceFrom: { vi: '~150,000 ₫/khách', en: '~₫150,000/guest', zh: '约15万越南盾/位' }, illustrative: true },
  { id: 'countryside-cycling', sub: 'ninhbinh', icon: 'leaf', photo: 'assets/photos/ent-countryside-cycling.jpg',
    name: { vi: 'Đạp xe làng quê Ninh Bình', en: 'Countryside cycling tour', zh: '宁平乡村骑行' },
    desc: { vi: 'Đạp xe qua ruộng lúa, làng nghề và chân núi đá vôi - nửa ngày hoặc cả ngày.', en: 'Cycle past rice paddies, craft villages and limestone foothills - half-day or full-day routes.', zh: '骑行穿过稻田、手工艺村和喀斯特山脚，半日或全日路线。' },
    priceFrom: { vi: '~300,000 ₫/khách', en: '~₫300,000/guest', zh: '约30万越南盾/位' }, illustrative: true },
  { id: 'cooking-class', sub: 'ninhbinh', icon: 'fork',
    name: { vi: 'Lớp học nấu ăn đặc sản Ninh Bình', en: 'Ninh Bình specialty cooking class', zh: '宁平特色烹饪课' },
    desc: { vi: 'Học nấu dê núi, cơm cháy cùng người dân địa phương, kết thúc bằng bữa ăn chung.', en: 'Learn to cook mountain goat and crispy rice with a local host, finished with a shared meal.', zh: '跟当地人学做山羊肉和锅巴饭，课程结束后共进餐食。' },
    priceFrom: { vi: '~450,000 ₫/khách', en: '~₫450,000/guest', zh: '约45万越南盾/位' }, illustrative: true },
  { id: 'xam-singing', sub: 'namdinh', icon: 'temple',
    name: { vi: 'Đêm nhạc Hát Xẩm & Chèo', en: 'Xẩm & Chèo folk-music evening', zh: '哈欣与嘲剧民乐之夜' },
    desc: { vi: 'Nghệ thuật hát rong Xẩm (gắn với vùng Nam Định) và hát Chèo truyền thống, biểu diễn định kỳ cho du khách.', en: 'Xẩm street-singing (rooted in the Nam Định area) and traditional Chèo opera, performed regularly for visitors.', zh: '源自南定地区的哈欣说唱与传统嘲剧，定期为游客演出。' },
    priceFrom: { vi: '~200,000 ₫/khách', en: '~₫200,000/guest', zh: '约20万越南盾/位' }, illustrative: true },
];

// Stories of Ninh Bình — composite, illustrative personas written for this academic prototype.
// They are NOT real named individuals; they represent common, researched life patterns in the merged province.
const STORIES = [
  { id: 'story-homestay', avatarColor: 'var(--color-primary)', photo: 'assets/photos/story-homestay.jpg',
    name: { vi: 'Chị Hạnh - chủ homestay trẻ ở Tam Cốc', en: 'Hạnh - young homestay owner in Tam Cốc', zh: '阿幸--三谷青年民宿主理人' },
    role: { vi: 'Khởi nghiệp du lịch cộng đồng', en: 'Community-tourism entrepreneur', zh: '社区旅游创业者' },
    excerpt: { vi: 'Nghỉ việc văn phòng ở Hà Nội để về quê mở homestay, chị Hạnh giờ đón khách quốc tế ngay trong sân nhà mình.', en: 'She left an office job in Hà Nội to open a homestay on her family\'s land, and now hosts international guests in her own courtyard.', zh: '她辞去河内的办公室工作，回乡在自家庭院开办民宿，如今接待着来自世界各地的客人。' } },
  { id: 'story-xam', avatarColor: 'var(--color-vermilion)',
    name: { vi: 'Bác Tốn - nghệ nhân hát Xẩm', en: 'Tốn - a Xẩm folk-singing artisan', zh: '顿师傅--哈欣说唱艺人' },
    role: { vi: 'Giữ gìn văn hoá truyền thống', en: 'Keeper of traditional culture', zh: '传统文化传承者' },
    excerpt: { vi: 'Hơn 40 năm gắn bó với tiếng đàn nhị, bác truyền nghề hát Xẩm cho lớp trẻ trong các buổi biểu diễn cuối tuần.', en: 'After 40 years with the two-stringed đàn nhị, he now passes the Xẩm tradition to younger performers at weekend shows.', zh: '与二胡相伴四十余年，他如今在周末演出中将哈欣技艺传授给年轻一代。' } },
  { id: 'story-engineer', avatarColor: 'var(--color-slate)', photo: 'assets/photos/story-engineer.jpg',
    name: { vi: 'Minh - kỹ sư trở về quê làm việc', en: 'Minh - an engineer who moved back home', zh: '明--返乡工作的工程师' },
    role: { vi: 'Nhân lực trẻ tại khu công nghiệp', en: 'Young talent at an industrial park', zh: '工业园区青年人才' },
    excerpt: { vi: 'Sau 5 năm làm việc ở TP.HCM, Minh chuyển về KCN Đồng Văn để gần gia đình mà vẫn giữ mức lương tốt.', en: 'After five years in Hồ Chí Minh City, Minh moved to the Đồng Văn industrial park to stay close to family without a pay cut.', zh: '在胡志明市工作五年后，明搬回同文工业园，既能陪伴家人，薪资也未受影响。' } },
];

// Live in Ninh Bình — homepage summary pillars (full detail lives on the dedicated Live page).
const LIVE_PILLARS = [
  { id: 'education', icon: 'home', photo: 'assets/photos/live-education.jpg',
    title: { vi: 'Giáo dục', en: 'Education', zh: '教育' },
    text: { vi: 'Hệ thống trường công từ mầm non đến THPT tại cả ba khu vực, cùng các trường đại học tại Nam Định và Phủ Lý.', en: 'Public schools from kindergarten to high school across all three areas, plus universities in Nam Định and Phủ Lý.', zh: '三个区域均设有从幼儿园到高中的公立学校体系，南定与普里设有大学。' } },
  { id: 'healthcare', icon: 'leaf', photo: 'assets/photos/live-health.jpg',
    title: { vi: 'Y tế', en: 'Healthcare', zh: '医疗' },
    text: { vi: 'Bệnh viện đa khoa tỉnh và các bệnh viện khu vực tại Ninh Bình, Nam Định, Hà Nam, kết nối chuyển tuyến với Hà Nội.', en: 'Provincial and regional general hospitals across Ninh Bình, Nam Định and Hà Nam, with referral links to Hà Nội.', zh: '宁平、南定、河南均设有省级与区域综合医院，并与河内建立转诊联系。' } },
  { id: 'housing', icon: 'bed', photo: 'assets/photos/live-housing.jpg',
    title: { vi: 'Nhà ở', en: 'Housing', zh: '住房' },
    text: { vi: 'Chi phí sinh hoạt và nhà ở thấp hơn đáng kể so với Hà Nội, với các khu dân cư mới quanh trung tâm hành chính.', en: 'Cost of living and housing well below Hà Nội, with new residential areas forming around the administrative centre.', zh: '生活与住房成本显著低于河内，行政中心周边正形成新的居住区。' } },
  { id: 'community', icon: 'growth', photo: 'assets/photos/live-community.jpg',
    title: { vi: 'Cộng đồng', en: 'Community', zh: '社区' },
    text: { vi: 'Làng nghề, lễ hội truyền thống (Phủ Dầy, Bái Đính, Đền Trần) và mạng lưới cộng đồng gắn kết chặt chẽ.', en: 'Craft villages, major traditional festivals (Phủ Dầy, Bái Đính, Đền Trần) and tightly knit community networks.', zh: '手工艺村、传统庙会（普娃、拜顶、陈朝祠）与紧密的社区网络。' } },
  { id: 'quality', icon: 'compass', photo: 'assets/photos/live-quality.jpg',
    title: { vi: 'Chất lượng sống', en: 'Quality of life', zh: '生活品质' },
    text: { vi: 'Không khí trong lành, gần thiên nhiên và di sản, nhưng vẫn cách Hà Nội chỉ 1–1.5 giờ di chuyển.', en: 'Clean air and easy access to nature and heritage, yet only 1–1.5 hours from Hà Nội.', zh: '空气清新，亲近自然与文化遗产，距河内仅1至1.5小时车程。' } },
];

const INDUSTRIAL_PARKS = [
  { id: 'gian-khau', sub: 'ninhbinh', name: { vi: 'KCN Gián Khẩu', en: 'Gián Khẩu Industrial Park', zh: '鉴口工业园' }, focus: { vi: 'Cơ khí, lắp ráp ô tô', en: 'Mechanical engineering, automotive assembly', zh: '机械工程，汽车组装' }, photo: 'assets/photos/work-gian-khau.jpg' },
  { id: 'dong-van', sub: 'hanam', name: { vi: 'KCN Đồng Văn (I–IV)', en: 'Đồng Văn Industrial Parks (I–IV)', zh: '同文工业园（I-IV）' }, focus: { vi: 'Điện tử, công nghệ cao (Wistron/Dell)', en: 'Electronics, high-tech (Wistron/Dell)', zh: '电子，高科技（纬创/戴尔）' }, photo: 'assets/photos/work-dong-van.jpg' },
  { id: 'hoa-xa', sub: 'namdinh', name: { vi: 'KCN Hòa Xá', en: 'Hòa Xá Industrial Park', zh: '和舍工业园' }, focus: { vi: 'Dệt may, cơ khí', en: 'Textiles & garments, mechanical', zh: '纺织服装，机械' }, photo: 'assets/photos/work-hoa-xa.jpg' },
  { id: 'hai-long', sub: 'namdinh', name: { vi: 'KCN Hải Long (VSIP Nam Định)', en: 'Hải Long Industrial Park (VSIP Nam Định)', zh: '海龙工业园（越新集团）' }, focus: { vi: 'Đa ngành, FDI', en: 'Multi-sector, FDI-focused', zh: '多行业，外商投资' } },
];

// Demo recruitment listings — illustrative, not live job postings.
const JOBS = [
  { id: 'job-electronics', icon: 'factory', sub: 'hanam',
    title: { vi: 'Kỹ thuật viên điện tử', en: 'Electronics technician', zh: '电子技术员' },
    org: { vi: 'Nhà máy tại KCN Đồng Văn', en: 'Factory at Đồng Văn Industrial Park', zh: '同文工业园工厂' }, illustrative: true },
  { id: 'job-tourism', icon: 'compass', sub: 'ninhbinh',
    title: { vi: 'Hướng dẫn viên du lịch', en: 'Tour guide', zh: '旅游导游' },
    org: { vi: 'Công ty lữ hành khu vực Tràng An', en: 'Tour operator, Tràng An area', zh: '长安地区旅行社' }, illustrative: true },
  { id: 'job-textile', icon: 'briefcase', sub: 'namdinh',
    title: { vi: 'Quản lý sản xuất dệt may', en: 'Textile production manager', zh: '纺织生产经理' },
    org: { vi: 'Nhà máy tại KCN Hòa Xá', en: 'Factory at Hòa Xá Industrial Park', zh: '和舍工业园工厂' }, illustrative: true },
];

// Photo credits for real photographs used (Wikimedia Commons CC-licensed photos, and
// Pexels-licensed stock photos — Pexels License: free to use, attribution appreciated
// but not legally required; credited here anyway for academic transparency).
// Pexels images marked "illustrative" are representative stand-ins (e.g. a generic
// Vietnamese dish or building) used where a verified photo of the exact named
// attraction/restaurant/stay was not available — see the "illustrative" note shown
// next to any entry built on estimated/demo data.
const PHOTO_CREDITS = [
  { file: 'live-health.jpg', title: 'Bệnh viện Đa khoa tỉnh Ninh Bình', author: null, license: 'Ảnh do dự án cung cấp', source: null },
  { file: 'phu-day.jpg', title: 'Quần thể di tích Phủ Dầy, Nam Định', author: null, license: 'Ảnh do dự án cung cấp', source: null },
  { file: 'trang-an.jpg', title: 'Vietnam, Ninh Binh, Limestone mountains, panoramic view from above', license: 'CC BY 4.0', source: 'Wikimedia Commons' },
  { file: 'tam-coc.jpg', title: 'Vietnam, Ninh Binh, Limestone peaks', author: 'Vyacheslav Argenberg', license: 'CC BY 4.0', source: 'Wikimedia Commons' },
  { file: 'hang-mua.jpg', title: 'View of Ninh Binh atop limestone rocks near Mua Cave', author: 'ElonggnolE', license: 'CC BY-SA 4.0', source: 'Wikimedia Commons' },
  { file: 'den-tran.jpg', title: 'DGJ 1692 - Dai Trung Gate', author: 'Dennis Jarvis', license: 'CC BY-SA 2.0', source: 'Wikimedia Commons' },
  { file: 'bai-dinh.jpg', title: 'VT Ninh Binh - 02 2023 - MIC04159 - Bai Dinh (1) - Insta', author: 'Travelphotographery', license: 'CC BY-SA 4.0', source: 'Wikimedia Commons' },
  { file: 'van-long.jpg', title: 'Van Long Nature Wetland Reserve, Ninh Binh', author: 'Andre Hospers', license: 'CC BY 4.0', source: 'Wikimedia Commons' },
  { file: 'tam-chuc.jpg', title: 'Majestic Tam Chúc Pagoda in Hà Nam, Vietnam', author: 'Haneul Trac', license: 'Pexels License', source: 'Pexels' },
  { file: 'hoa-lu.jpg', title: 'Karst river landscape, Ninh Bình (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'thinh-long.jpg', title: 'Traditional fishing boat on the Vietnamese coast (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'food-thang-long.jpg', title: 'Grilled meat with rice, Vietnamese dish (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'food-hoang-cuisine.jpg', title: 'Grilled meat with rice, Vietnamese dish (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'food-cua-ba.jpg', title: 'Grilled meat with rice, Vietnamese dish (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'food-pho-van-cu.jpg', title: 'Phở soup noodles in a ceramic bowl', license: 'Pexels License', source: 'Pexels' },
  { file: 'food-eel-vermicelli.jpg', title: 'Vietnamese noodle soup (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'food-banh-cuon-phu-ly.jpg', title: 'Vietnamese Bánh Cuốn with toppings', license: 'Pexels License', source: 'Pexels' },
  { file: 'food-trung-tuyet.jpg', title: 'Vietnamese fried dish with rice (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'food-spice-garden.jpg', title: 'Summer garden at a restaurant', author: 'Huỳnh Đạt', license: 'Pexels License', source: 'Pexels' },
  { file: 'food-thuy-ta.jpg', title: 'Vibrant seafood platter with fresh ingredients', license: 'Pexels License', source: 'Pexels' },
  { file: 'food-nam-thai.jpg', title: 'Table full of traditional Vietnamese dishes', license: 'Pexels License', source: 'Pexels' },
  { file: 'stay-emeralda-tamcoc.jpg', title: 'Resort pool surrounded by palm trees, Vietnam (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'stay-emeralda-ninhbinh.jpg', title: 'Resort pool surrounded by palm trees, Vietnam (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'stay-tam-coc-garden.jpg', title: 'Path in garden on a tropical resort (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'stay-trang-an-garden.jpg', title: 'Path in garden on a tropical resort (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'stay-hidden-charm.jpg', title: 'Hotel buildings reflecting in a water pool (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'stay-nam-cuong.jpg', title: 'Hotel buildings reflecting in a water pool (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'stay-tru-hilton-namdinh.jpg', title: 'Hotel buildings reflecting in a water pool (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'stay-muong-thanh-hanam.jpg', title: 'Hotel buildings reflecting in a water pool (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'stay-tam-coc-serenity.jpg', title: 'Farmhouse by a rice field, Vietnam', author: 'Duc Nguyen', license: 'Pexels License', source: 'Pexels' },
  { file: 'stay-friendly-homestay.jpg', title: 'House surrounded by a rice field, Vietnam', author: 'Quang Nguyen Vinh', license: 'Pexels License', source: 'Pexels' },
  { file: 'ent-boat-rowing.jpg', title: 'Traditional rowboat on Tam Cốc river, Ninh Bình', license: 'Pexels License', source: 'Pexels' },
  { file: 'ent-countryside-cycling.jpg', title: 'Rural rice fields on a sunny day, Vietnam (illustrative)', license: 'Pexels License', source: 'Pexels' },
  { file: 'story-homestay.jpg', title: 'House surrounded by a rice field, Vietnam', author: 'Quang Nguyen Vinh', license: 'Pexels License', source: 'Pexels' },
  { file: 'story-engineer.jpg', title: 'Circuit boards in a Vietnamese electronics factory, Hà Nội', author: 'Andrey Matveev', license: 'Pexels License', source: 'Pexels' },
  { file: 'live-education.jpg', title: 'Vietnamese school classroom with students and teachers', license: 'Pexels License', source: 'Pexels' },
  { file: 'live-housing.jpg', title: 'Aerial photography of a residential village, Vietnam', author: 'Quang Nguyen Vinh', license: 'Pexels License', source: 'Pexels' },
  { file: 'live-community.jpg', title: 'Lion dance during Lunar New Year, Vietnam', license: 'Pexels License', source: 'Pexels' },
  { file: 'live-quality.jpg', title: 'Terraced rice fields at sunrise, Vietnam', license: 'Pexels License', source: 'Pexels' },
  { file: 'work-dong-van.jpg', title: 'Circuit boards in a Vietnamese electronics factory, Hà Nội', author: 'Andrey Matveev', license: 'Pexels License', source: 'Pexels' },
  { file: 'work-gian-khau.jpg', title: 'Engineer supervising robotic machinery in a factory, Vietnam', license: 'Pexels License', source: 'Pexels' },
  { file: 'work-hoa-xa.jpg', title: 'Worker operating machinery in a factory (illustrative)', license: 'Pexels License', source: 'Pexels' },
];

/* =========================================================================
   DETAIL-PAGE CONTENT - Food & Restaurants / Accommodation / Attractions
   ---------------------------------------------------------------------
   Research policy (per project brief):
   - phone / email / website / social are REAL and verified where present.
     Never invented - a null value means "not publicly available" and the
     UI must say so rather than leaving the field blank or guessing.
   - Menu items, room prices, ticket add-ons, ratings, review counts and
     guest-review text are ESTIMATED/ILLUSTRATIVE demo data (the UI tags
     every such figure "Giá ước tính / Estimated price"), built from
     realistic regional price ranges found during research.
   - mapQuery never fabricates GPS coordinates: it opens a Google Maps
     text search for the real business name + area, which is honest and
     always resolves to the right neighbourhood even without a verified pin.
   ========================================================================= */
function mapLink(q){ return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); }

/* ---------------------------------------------------------------------
   Straight-line distance helper (Haversine, km). Used only for rough
   route/fare ESTIMATES from real reference coordinates - never presented
   as a live routing result. A x1.3 road-distance correction factor is
   applied where this is used, and always labeled as an estimate.
   ------------------------------------------------------------------- */
function haversineKm(lat1, lng1, lat2, lng2){
  const R = 6371;
  const toRad = d => d * Math.PI / 180;
  const dLat = toRad(lat2-lat1), dLng = toRad(lng2-lng1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

/* ---------------------------------------------------------------------
   TRANSPORTATION - real providers operating in Vietnam (Be, Grab, Xanh SM),
   with REAL official website/hotline (verified via public app-store
   listings and company sources, checked Dec 2025). Per-km fare figures
   are ESTIMATED REFERENCE ranges built from widely reported public price
   ranges for the Vietnamese ride-hailing market - NOT live quotes from
   any provider's API (no such API/affiliate feed is connected here).
   ------------------------------------------------------------------- */
const TRANSPORT_PROVIDERS = [
  {
    id: 'be', name: 'Be', website: 'https://www.be.com.vn', hotline: '1900 23 23 45',
    desc: { vi: 'Nền tảng gọi xe đa dịch vụ của Việt Nam (xe máy, ô tô, giao hàng).', en: 'A Vietnamese multi-service ride-hailing platform (bike, car, delivery).', zh: '越南本土多元化叫车平台（摩的、汽车、快递）。' },
    categories: {
      bike: { capacity: 1, perKm: [9000, 13000] },
      car: { capacity: 4, perKm: [11000, 16000] },
      premium: { capacity: 4, perKm: [16000, 22000] },
    },
  },
  {
    id: 'grab', name: 'Grab', website: 'https://www.grab.com/vn/en/', hotline: null,
    desc: { vi: 'Nền tảng gọi xe quốc tế, mạng lưới rộng tại các thành phố và điểm du lịch.', en: 'An international ride-hailing platform with wide coverage in cities and tourist areas.', zh: '国际叫车平台，在城市与旅游区网络覆盖广泛。' },
    categories: {
      bike: { capacity: 1, perKm: [10000, 14000] },
      car: { capacity: 4, perKm: [12000, 17000] },
      premium: { capacity: 4, perKm: [18000, 25000] },
      suv: { capacity: 7, perKm: [20000, 28000] },
    },
  },
  {
    id: 'xanhsm', name: 'Xanh SM (Green SM)', website: 'https://www.xanhsm.com', hotline: '1900 2097',
    desc: { vi: 'Hãng taxi điện 100% đầu tiên tại Việt Nam, thuộc Tập đoàn Vingroup.', en: "Vietnam's first 100%-electric taxi brand, part of the Vingroup ecosystem.", zh: '越南首个百分百纯电动出租车品牌，隶属Vingroup集团。' },
    categories: {
      bike: { capacity: 1, perKm: [9000, 12000] },
      car: { capacity: 4, perKm: [13000, 17000] },
      premium: { capacity: 4, perKm: [19000, 24000] },
    },
  },
];
const VEHICLE_CATEGORY_LABELS = {
  bike: { vi: 'Xe máy', en: 'Motorbike ride', zh: '摩托车' },
  car: { vi: 'Ô tô tiêu chuẩn', en: 'Standard car', zh: '标准汽车' },
  premium: { vi: 'Ô tô cao cấp / Điện cao cấp', en: 'Premium / premium EV car', zh: '高级轿车' },
  suv: { vi: 'Xe sức chứa lớn (7 chỗ)', en: 'Larger-capacity vehicle (7-seat)', zh: '大容量车辆（7座）' },
};
function estimateFareRange(distanceKm, category){
  const rows = TRANSPORT_PROVIDERS.filter(p=>p.categories[category]).map(p=>{
    const [lo,hi] = p.categories[category].perKm;
    return { provider: p, low: Math.round(lo*distanceKm/1000)*1000, high: Math.round(hi*distanceKm/1000)*1000 };
  });
  return rows;
}
function suggestVehicleCategory(distanceKm){
  if(distanceKm <= 4) return 'bike';
  if(distanceKm <= 25) return 'car';
  return 'premium';
}

/* ---------------------------------------------------------------------
   Attraction category, derived from the existing `tags` field - used by
   the flexible Heritage Footprints "alternative destinations" picker.
   Real tags already present on each ATTRACTIONS entry; nothing invented.
   ------------------------------------------------------------------- */
const ATTR_CATEGORY_LABELS = {
  heritage:  { vi: 'Di sản', en: 'Heritage', zh: '遗产' },
  nature:    { vi: 'Thiên nhiên', en: 'Nature', zh: '自然' },
  culture:   { vi: 'Văn hoá', en: 'Culture', zh: '文化' },
  spiritual: { vi: 'Tâm linh', en: 'Spirituality', zh: '信仰' },
  entertainment: { vi: 'Giải trí', en: 'Entertainment', zh: '娱乐' },
  local:     { vi: 'Trải nghiệm địa phương', en: 'Local experience', zh: '本地体验' },
};
function destinationCategory(a){
  const tags = a.tags || [];
  if(tags.includes('spiritual') || tags.includes('pilgrimage')) return 'spiritual';
  if(tags.includes('unesco') || tags.includes('history') || tags.includes('heritage')) return 'heritage';
  if(tags.includes('nature') || tags.includes('wildlife') || tags.includes('beach')) return 'nature';
  if(tags.includes('festival')) return 'culture';
  if(tags.includes('family') || tags.includes('quiet')) return 'local';
  return 'local';
}

// Shared facility phrases (trilingual), reused across room types to keep the data compact.
const FAC = {
  ac: { vi: 'Điều hoà', en: 'Air conditioning', zh: '空调' },
  wifi: { vi: 'Wifi miễn phí', en: 'Free Wifi', zh: '免费Wifi' },
  breakfast: { vi: 'Bao gồm bữa sáng', en: 'Breakfast included', zh: '含早餐' },
  nobreakfast: { vi: 'Chưa gồm bữa sáng', en: 'Breakfast not included', zh: '不含早餐' },
  mtview: { vi: 'View núi đá vôi', en: 'Limestone mountain view', zh: '石灰岩山景' },
  gardenview: { vi: 'View vườn / ruộng lúa', en: 'Garden / rice-paddy view', zh: '花园/稻田景' },
  pool: { vi: 'Dùng chung hồ bơi', en: 'Shared swimming pool access', zh: '共用泳池' },
  privatepool: { vi: 'Hồ bơi riêng trong phòng', en: 'Private plunge pool', zh: '私人泳池' },
  balcony: { vi: 'Ban công riêng', en: 'Private balcony', zh: '独立阳台' },
  bike: { vi: 'Mượn xe đạp miễn phí', en: 'Free bicycle rental', zh: '免费自行车租借' },
  minibar: { vi: 'Minibar & két an toàn', en: 'Minibar & in-room safe', zh: '迷你吧与保险箱' },
  bathtub: { vi: 'Bồn tắm', en: 'Bathtub', zh: '浴缸' },
  spa: { vi: 'Ưu đãi dịch vụ spa', en: 'Spa service discount', zh: '水疗服务优惠' },
};

// ----- Food & Restaurants: menus, hours, verified contact where available, illustrative ratings/reviews -----
const RESTAURANT_DETAILS = {
  'thang-long': {
    address: 'Thôn Chi Phong, Xã Trường Yên, Huyện Hoa Lư, Tỉnh Ninh Bình', addressZh: '宁平省华闾县长安乡芝峰村',
    intro: { vi: 'Nhà hàng dê núi lâu năm ngay cửa ngõ khu du lịch Tràng An, quen thuộc với các đoàn khách tham quan.', en: 'A long-running mountain-goat specialty restaurant at the gateway to the Tràng An tourist area, popular with tour groups.', zh: '位于长安旅游区入口的老牌山羊肉餐厅，深受旅行团欢迎。' },
    hours: { vi: '07:00 – 22:30 (hằng ngày)', en: '7:00 AM – 10:30 PM (daily)', zh: '07:00–22:30（每日）' },
    contact: { phone: '0975 155 458', email: 'thanglongnk@gmail.com', website: null, facebook: null },
    priceRangeNote: { vi: 'Khoảng giá món ăn: 110.000 – 400.000 ₫', en: 'Menu price range: 110,000–400,000 ₫', zh: '菜品价格区间：110,000–400,000越南盾' },
    rating: 4.5, reviewCount: 186,
    menu: [
      { name: { vi: 'Dê nướng riềng mẻ', en: 'Grilled goat with galangal & fermented rice', zh: '山姜发酵烤山羊' }, price: 220000 },
      { name: { vi: 'Dê tái chanh', en: 'Lime-cured goat', zh: '柠檬羊肉' }, price: 180000 },
      { name: { vi: 'Cơm cháy chà bông', en: 'Crispy rice with pork floss', zh: '肉松锅巴饭' }, price: 60000 },
      { name: { vi: 'Lẩu dê (2 người)', en: 'Goat hotpot (serves 2)', zh: '山羊火锅（2人份）' }, price: 400000 },
    ],
    reviews: [
      { author: 'Hải', stars: 5, text: { vi: 'Dê nướng riềng mẻ rất đậm vị, sân rộng rãi tiện cho đoàn đông.', en: 'The galangal-grilled goat was full of flavour, and the spacious grounds suit large tour groups.', zh: '山姜烤羊味道浓郁，场地宽敞适合团客。' } },
      { author: 'Linh', stars: 4, text: { vi: 'Món ngon nhưng giá hơi cao vào mùa cao điểm.', en: 'Good food, though prices run a bit high in peak season.', zh: '菜品不错，但旺季价格略高。' } },
    ],
  },
  'hoang-cuisine': {
    intro: { vi: 'Nhà hàng chuyên set dê núi nhiều món, phù hợp cho nhóm gia đình hoặc bạn bè.', en: 'A restaurant specializing in multi-course mountain-goat set menus, suited to family or friend groups.', zh: '专营多道式山羊套餐的餐厅，适合家庭或朋友聚餐。' },
    hours: { vi: '10:00 – 21:30 (hằng ngày)', en: '10:00 AM – 9:30 PM (daily)', zh: '10:00–21:30（每日）' },
    contact: { phone: null, email: null, website: null, facebook: null },
    priceRangeNote: { vi: 'Giá ước tính theo set 2–4 người', en: 'Estimated prices for a 2–4 person set', zh: '2-4人套餐估计价格' },
    rating: 4.4, reviewCount: 97,
    menu: [
      { name: { vi: 'Set dê 5 món (2 khách)', en: '5-course goat set (2 people)', zh: '山羊五道套餐（2人）' }, price: 850000 },
      { name: { vi: 'Lẩu dê', en: 'Goat hotpot', zh: '山羊火锅' }, price: 450000 },
      { name: { vi: 'Rau rừng xào tỏi', en: 'Forest greens stir-fried with garlic', zh: '蒜炒野菜' }, price: 60000 },
    ],
    reviews: [
      { author: 'Mai', stars: 4, text: { vi: 'Set 5 món khá đầy đặn, hợp cho nhóm 4 người.', en: 'The 5-course set is generous, good for a group of four.', zh: '五道套餐分量十足，适合四人小组。' } },
      { author: 'Tom (UK)', stars: 5, text: { vi: 'Hương vị độc đáo, nhân viên nhiệt tình.', en: 'Unique flavours, and the staff were very attentive.', zh: '口味独特，服务员很热情。' } },
    ],
  },
  'cua-ba': {
    intro: { vi: 'Nằm ngay trong khu du lịch Tràng An, tiện dừng chân sau chuyến đi thuyền.', en: 'Located right inside the Tràng An tourist area - a convenient stop after a boat tour.', zh: '位于长安旅游区内，乘船游览后方便用餐。' },
    hours: { vi: '08:00 – 20:00 (hằng ngày)', en: '8:00 AM – 8:00 PM (daily)', zh: '08:00–20:00（每日）' },
    contact: { phone: null, email: null, website: null, facebook: null },
    priceRangeNote: { vi: 'Giá ước tính theo món', en: 'Estimated price per dish', zh: '每道菜估计价格' },
    rating: 4.3, reviewCount: 64,
    menu: [
      { name: { vi: 'Dê tái chanh', en: 'Lime-cured goat', zh: '柠檬羊肉' }, price: 190000 },
      { name: { vi: 'Cơm cháy', en: 'Crispy rice', zh: '锅巴饭' }, price: 50000 },
      { name: { vi: 'Ốc nhồi hấp', en: 'Steamed stuffed snails', zh: '蒸酿田螺' }, price: 90000 },
    ],
    reviews: [
      { author: 'Phương', stars: 4, text: { vi: 'Vị trí tiện lợi, món ăn ổn, phục vụ nhanh.', en: 'Convenient location, decent food, quick service.', zh: '位置方便，菜品不错，上菜快。' } },
    ],
  },
  'spice-garden': {
    intro: { vi: 'Không gian sân vườn gần bến thuyền Tam Cốc, thực đơn Việt đa dạng cho cả khách lẻ và đoàn.', en: 'A garden-style restaurant near the Tam Cốc pier with a varied Vietnamese menu for solo travelers and groups alike.', zh: '靠近三谷码头的花园式餐厅，菜单丰富，适合散客与团体。' },
    hours: { vi: '07:00 – 21:00 (hằng ngày)', en: '7:00 AM – 9:00 PM (daily)', zh: '07:00–21:00（每日）' },
    contact: { phone: null, email: null, website: null, facebook: null },
    priceRangeNote: { vi: 'Giá ước tính theo món', en: 'Estimated price per dish', zh: '每道菜估计价格' },
    rating: 4.3, reviewCount: 112,
    menu: [
      { name: { vi: 'Gà nướng lá chanh', en: 'Grilled chicken with lime leaf', zh: '柠檬叶烤鸡' }, price: 180000 },
      { name: { vi: 'Cá kho tộ', en: 'Clay-pot braised fish', zh: '砂锅红烧鱼' }, price: 160000 },
      { name: { vi: 'Rau củ xào thập cẩm', en: 'Mixed vegetable stir-fry', zh: '什锦炒蔬菜' }, price: 55000 },
    ],
    reviews: [
      { author: 'Sarah (AU)', stars: 5, text: { vi: 'Vườn mát mẻ, đồ ăn tươi ngon.', en: 'Lovely shaded garden seating, fresh-tasting food.', zh: '花园阴凉舒适，食物新鲜美味。' } },
    ],
  },
  'trung-tuyet': {
    intro: { vi: 'Quán ăn bình dân nổi tiếng với cơm cháy và ốc núi, giá hợp lý.', en: 'A popular casual eatery known for crispy rice and mountain snails at reasonable prices.', zh: '以锅巴饭和山螺闻名的大众化餐馆，价格实惠。' },
    hours: { vi: '09:00 – 20:30 (hằng ngày)', en: '9:00 AM – 8:30 PM (daily)', zh: '09:00–20:30（每日）' },
    contact: { phone: null, email: null, website: null, facebook: null },
    priceRangeNote: { vi: 'Giá ước tính theo món', en: 'Estimated price per dish', zh: '每道菜估计价格' },
    rating: 4.2, reviewCount: 58,
    menu: [
      { name: { vi: 'Cơm cháy thịt bò', en: 'Crispy rice with beef', zh: '牛肉锅巴饭' }, price: 60000 },
      { name: { vi: 'Ốc núi xào sả ớt', en: 'Mountain snails stir-fried with lemongrass & chili', zh: '香茅辣椒炒山螺' }, price: 95000 },
      { name: { vi: 'Canh rau đay cua', en: 'Crab & jute-leaf soup', zh: '螃蟹黄麻叶汤' }, price: 45000 },
    ],
    reviews: [
      { author: 'Đức', stars: 4, text: { vi: 'Quán nhỏ nhưng món cơm cháy rất giòn ngon.', en: 'A small spot, but the crispy rice is excellent.', zh: '店面不大，但锅巴饭非常香脆好吃。' } },
    ],
  },
  'eel-vermicelli': {
    intro: { vi: 'Quán vỉa hè lâu năm chuyên bún lươn, món ăn sáng quen thuộc của người Ninh Bình.', en: 'A long-running street-food stall specializing in eel vermicelli, a breakfast staple for locals in Ninh Bình.', zh: '经营多年的路边摊，专营鳝鱼米线，是宁平当地人常吃的早餐。' },
    hours: { vi: '06:00 – 11:00 (hằng ngày, chỉ buổi sáng)', en: '6:00 AM – 11:00 AM (mornings only, daily)', zh: '06:00–11:00（仅早晨，每日）' },
    contact: { phone: null, email: null, website: null, facebook: null },
    priceRangeNote: { vi: 'Giá ước tính theo tô', en: 'Estimated price per bowl', zh: '每碗估计价格' },
    rating: 4.6, reviewCount: 143,
    menu: [
      { name: { vi: 'Bún lươn', en: 'Eel vermicelli soup', zh: '鳝鱼米线' }, price: 45000 },
      { name: { vi: 'Miến mọc', en: 'Glass-noodle soup with pork balls', zh: '肉丸粉丝汤' }, price: 40000 },
      { name: { vi: 'Trứng vịt lộn', en: 'Balut (fertilized duck egg)', zh: '鸭仔蛋' }, price: 15000 },
    ],
    reviews: [
      { author: 'Nga', stars: 5, text: { vi: 'Bún lươn chuẩn vị tuổi thơ, nước dùng ngọt thanh.', en: 'Classic, nostalgic flavour - the broth is clean and naturally sweet.', zh: '味道怀旧地道，汤头清甜。' } },
    ],
  },
  'thuy-ta': {
    intro: { vi: 'Nhà hàng view hồ Vị Xuyên, chuyên hải sản và món Bắc Bộ truyền thống.', en: 'A restaurant overlooking Vị Xuyên Lake, specializing in seafood and traditional northern dishes.', zh: '面朝位川湖的餐厅，专营海鲜与传统北部菜。' },
    hours: { vi: '10:00 – 22:00 (hằng ngày)', en: '10:00 AM – 10:00 PM (daily)', zh: '10:00–22:00（每日）' },
    contact: { phone: null, email: null, website: null, facebook: null },
    priceRangeNote: { vi: 'Giá ước tính theo món', en: 'Estimated price per dish', zh: '每道菜估计价格' },
    rating: 4.3, reviewCount: 72,
    menu: [
      { name: { vi: 'Tôm hấp nước dừa', en: 'Shrimp steamed in coconut water', zh: '椰汁蒸虾' }, price: 220000 },
      { name: { vi: 'Cá song hấp xì dầu', en: 'Steamed grouper with soy sauce', zh: '豉油蒸石斑鱼' }, price: 280000 },
      { name: { vi: 'Canh cua đồng', en: 'Field-crab soup', zh: '田蟹汤' }, price: 65000 },
    ],
    reviews: [
      { author: 'Khánh', stars: 4, text: { vi: 'View hồ đẹp, hải sản tươi.', en: 'Great lake view, seafood was fresh.', zh: '湖景优美，海鲜新鲜。' } },
    ],
  },
  'pho-van-cu': {
    intro: { vi: 'Quán phở trong làng Vân Cù - một trong những nơi được xem là cái nôi của món phở.', en: 'A phở stall in Vân Cù village - widely regarded as one of the birthplaces of the dish.', zh: '位于云规村的河粉小店--被视为河粉的发源地之一。' },
    hours: { vi: '06:00 – 13:00 (hằng ngày, chỉ buổi sáng–trưa)', en: '6:00 AM – 1:00 PM (mornings into midday, daily)', zh: '06:00–13:00（早晨至中午，每日）' },
    contact: { phone: null, email: null, website: null, facebook: null },
    priceRangeNote: { vi: 'Giá ước tính theo tô', en: 'Estimated price per bowl', zh: '每碗估计价格' },
    rating: 4.6, reviewCount: 201,
    menu: [
      { name: { vi: 'Phở bò tái', en: 'Rare-beef phở', zh: '生牛肉河粉' }, price: 45000 },
      { name: { vi: 'Phở bò chín', en: 'Well-done beef phở', zh: '熟牛肉河粉' }, price: 45000 },
      { name: { vi: 'Quẩy giòn', en: 'Crispy fried dough stick', zh: '脆油条' }, price: 10000 },
    ],
    reviews: [
      { author: 'Peter (US)', stars: 5, text: { vi: 'Đi tìm "nguồn gốc" của phở và không thất vọng.', en: 'Came looking for the "origin" of phở and was not disappointed.', zh: '专程寻找河粉"发源地"，没有失望。' } },
    ],
  },
  'nam-thai': {
    intro: { vi: 'Nhà hàng chuyên cỗ Bắc Bộ và món gia đình, phù hợp cho tiệc nhỏ.', en: 'A restaurant specializing in northern-style set banquets and family dishes, suited to small gatherings.', zh: '专营北部宴席与家常菜的餐厅，适合小型聚会。' },
    hours: { vi: '10:00 – 21:00 (hằng ngày)', en: '10:00 AM – 9:00 PM (daily)', zh: '10:00–21:00（每日）' },
    contact: { phone: null, email: null, website: null, facebook: null },
    priceRangeNote: { vi: 'Giá ước tính theo món', en: 'Estimated price per dish', zh: '每道菜估计价格' },
    rating: 4.2, reviewCount: 49,
    menu: [
      { name: { vi: 'Giò lụa', en: 'Vietnamese pork sausage (giò lụa)', zh: '越南猪肉肠' }, price: 90000 },
      { name: { vi: 'Nem rán (10 cái)', en: 'Fried spring rolls (10 pcs)', zh: '炸春卷（10个）' }, price: 80000 },
      { name: { vi: 'Xôi gấc', en: 'Gấc-fruit sticky rice', zh: '红木鳖果糯米饭' }, price: 30000 },
    ],
    reviews: [
      { author: 'Hương', stars: 4, text: { vi: 'Món ăn đúng vị cỗ truyền thống miền Bắc.', en: 'Authentic flavours of a traditional northern banquet.', zh: '味道正宗，北部传统宴席风味。' } },
    ],
  },
  'banh-cuon-phu-ly': {
    intro: { vi: 'Quán vỉa hè khu chợ chuyên bánh cuốn chả nướng - đặc sản Hà Nam.', en: 'A street-side stall at the market specializing in steamed rice-roll with grilled pork patties - a Hà Nam specialty.', zh: '市场边的路边摊，专营烤肉肠粉--河南特色小吃。' },
    hours: { vi: '06:00 – 10:30 (hằng ngày, chỉ buổi sáng)', en: '6:00 AM – 10:30 AM (mornings only, daily)', zh: '06:00–10:30（仅早晨，每日）' },
    contact: { phone: null, email: null, website: null, facebook: null },
    priceRangeNote: { vi: 'Giá ước tính theo suất', en: 'Estimated price per serving', zh: '每份估计价格' },
    rating: 4.5, reviewCount: 88,
    menu: [
      { name: { vi: 'Bánh cuốn chả nướng', en: 'Steamed rice-roll with grilled pork patties', zh: '烤肉肠粉' }, price: 35000 },
      { name: { vi: 'Bánh cuốn trứng', en: 'Steamed rice-roll with egg', zh: '鸡蛋肠粉' }, price: 30000 },
    ],
    reviews: [
      { author: 'Tuấn', stars: 5, text: { vi: 'Chả nướng thơm, nước chấm chua ngọt vừa miệng.', en: 'Fragrant grilled patties, dipping sauce nicely balanced.', zh: '烤肉香，蘸汁酸甜适中。' } },
    ],
  },
};

// ----- Accommodation: room types + pricing, policies, verified contact where available -----
const STAY_DETAILS = {
  'emeralda-tamcoc': {
    address: 'Trang An Scenic Landscape Complex, Van Lam Hamlet, Ninh Hai Commune, Hoa Lư District, Ninh Bình', addressZh: '宁平省华闾县宁海乡文林村长安风景区',
    intro: { vi: 'Resort 4–5 sao phong cách Đông Dương, nằm sát Quần thể danh thắng Tràng An và bến thuyền Tam Cốc.', en: 'A 4–5 star Indochine-style resort right beside the Tràng An Landscape Complex and the Tam Cốc pier.', zh: '印度支那风情的4-5星度假村，紧邻长安风景区与三谷码头。' },
    contact: { phone: '+84 (0)9888 71868', email: 'rsvn@emeraldatamcoc.com', website: 'https://www.emeraldatamcoc.com', facebook: null },
    checkin: '14:00', checkout: '12:00',
    rating: 4.5, reviewCount: 312,
    rooms: [
      { id: 'deluxe-twin', name: { vi: 'Deluxe Twin', en: 'Deluxe Twin', zh: '豪华双床房' }, capacity: 2, pricePerNight: 2100000, extraGuestFee: 400000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.minibar, FAC.gardenview] },
      { id: 'royal-double', name: { vi: 'Royal Double', en: 'Royal Double', zh: '皇家大床房' }, capacity: 2, pricePerNight: 2900000, extraGuestFee: 500000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.minibar, FAC.bathtub, FAC.balcony] },
    ],
    reviews: [
      { author: 'Claire (FR)', stars: 5, text: { vi: 'Không gian sang trọng, gần Tam Cốc, bữa sáng phong phú.', en: 'Elegant grounds, close to Tam Cốc, and a generous breakfast buffet.', zh: '环境优雅，靠近三谷，早餐丰盛。' } },
      { author: 'Minh', stars: 4, text: { vi: 'Đẹp nhưng hơi xa trung tâm thành phố.', en: 'Beautiful, though a bit far from the city centre.', zh: '很美，但离市中心稍远。' } },
    ],
  },
  'emeralda-ninhbinh': {
    address: 'Van Long Nature Reserve, Gia Văn Commune, Gia Viễn District, Ninh Bình', addressZh: '宁平省嘉远县嘉云乡云龙自然保护区',
    intro: { vi: 'Resort phong cách làng cổ bên cạnh Khu bảo tồn thiên nhiên Vân Long, nhiều villa giữa vườn cây.', en: 'A traditional-village-style resort beside the Vân Long Nature Reserve, with villa-style rooms set in gardens.', zh: '位于云龙自然保护区旁的古村风格度假村，别墅式客房环绕花园。' },
    contact: { phone: '+84 229 365 8333', email: 'rsvn.nb@emeraldaresort.com', website: 'https://www.emeraldaresort.com', facebook: null },
    checkin: '14:00', checkout: '12:00',
    rating: 4.4, reviewCount: 198,
    rooms: [
      { id: 'garden-villa', name: { vi: 'Garden Villa', en: 'Garden Villa', zh: '花园别墅' }, capacity: 2, pricePerNight: 1800000, extraGuestFee: 350000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.gardenview, FAC.bike] },
      { id: 'family-duplex', name: { vi: 'Family Duplex', en: 'Family Duplex', zh: '家庭复式房' }, capacity: 4, pricePerNight: 2600000, extraGuestFee: 400000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.pool, FAC.balcony] },
    ],
    reviews: [
      { author: 'Robert (UK)', stars: 5, text: { vi: 'Yên tĩnh, gần Vân Long, phù hợp nghỉ dưỡng dài ngày.', en: 'Quiet, close to Vân Long, well suited to a longer relaxing stay.', zh: '安静，靠近云龙，适合长住休养。' } },
    ],
  },
  'tam-coc-garden': {
    address: 'Hải Nham Hamlet, Ninh Hải Commune, Hoa Lư District, Ninh Bình', addressZh: '宁平省华闾县宁海乡海岩村',
    intro: { vi: 'Khu nghỉ boutique theo phong cách bungalow, sát cổng vào Tràng An, nổi tiếng với vườn và hồ bơi riêng ở một số phòng.', en: 'A boutique bungalow-style property right at the Tràng An entrance, known for its gardens and some rooms with private pools.', zh: '平房式精品度假地，紧邻长安入口，以花园及部分带私人泳池的客房闻名。' },
    contact: { phone: '+84 378 253 555', email: 'contact@tamcocgarden.com', website: null, facebook: null },
    checkin: '15:00', checkout: '11:00',
    rating: 4.6, reviewCount: 221,
    rooms: [
      { id: 'garden-bungalow', name: { vi: 'Garden Bungalow', en: 'Garden Bungalow', zh: '花园平房' }, capacity: 2, pricePerNight: 1400000, extraGuestFee: 300000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.mtview, FAC.bike] },
      { id: 'pool-bungalow', name: { vi: 'Sunset Valley Bungalow (hồ bơi riêng)', en: 'Sunset Valley Bungalow (private pool)', zh: '日落谷平房（私人泳池）' }, capacity: 2, pricePerNight: 2200000, extraGuestFee: 350000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.privatepool, FAC.mtview] },
    ],
    reviews: [
      { author: 'Yuki (JP)', stars: 5, text: { vi: 'Phòng có hồ bơi riêng tuyệt đẹp, nhân viên thân thiện.', en: 'The private-pool room was stunning, and the staff were very friendly.', zh: '带私人泳池的房间很美，员工很友好。' } },
    ],
  },
  'hidden-charm': {
    address: 'No. 9, Tam Cốc – Bích Động Tourist Center, Ninh Thắng, Hoa Lư District, Ninh Bình', addressZh: '宁平省华闾县宁胜三谷-碧洞旅游中心9号',
    intro: { vi: 'Khách sạn 4 sao nhìn ra ruộng lúa và núi đá vôi, ngay trong khu du lịch Tam Cốc – Bích Động.', en: 'A 4-star hotel overlooking rice paddies and limestone peaks, inside the Tam Cốc – Bích Động tourist area.', zh: '面朝稻田与喀斯特山峰的四星级酒店，位于三谷-碧洞旅游区内。' },
    contact: { phone: '+84 229 388 8555', email: null, website: 'https://www.hiddencharmresort.com', facebook: null },
    checkin: '14:00', checkout: '12:00',
    rating: 4.3, reviewCount: 311,
    rooms: [
      { id: 'deluxe-ricefield', name: { vi: 'Deluxe Ricefield View', en: 'Deluxe Ricefield View', zh: '豪华稻田景房' }, capacity: 2, pricePerNight: 1100000, extraGuestFee: 250000, facilities: [FAC.ac, FAC.wifi, FAC.gardenview, FAC.minibar] },
      { id: 'suite-mountain', name: { vi: 'Suite Mountain View', en: 'Suite Mountain View', zh: '套房山景房' }, capacity: 3, pricePerNight: 1650000, extraGuestFee: 300000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.mtview, FAC.balcony] },
    ],
    reviews: [
      { author: 'Emma (CA)', stars: 4, text: { vi: 'View từ ban công đẹp, gần bến thuyền Tam Cốc.', en: 'Lovely balcony view, close to the Tam Cốc pier.', zh: '阳台景色优美，靠近三谷码头。' } },
    ],
  },
  'tam-coc-serenity': {
    address: 'Tam Coc Road, Ninh Bình', addressZh: '宁平省三谷路',
    intro: { vi: 'Khách sạn & bungalow quy mô vừa gần Tam Cốc, có hồ bơi ngoài trời và dịch vụ thuê xe đạp.', en: 'A mid-size hotel & bungalow property near Tam Cốc with an outdoor pool and bicycle rental.', zh: '靠近三谷的中型酒店与平房，设有室外泳池及自行车租借服务。' },
    contact: { phone: null, email: null, website: null, facebook: null },
    checkin: '14:00', checkout: '12:00',
    rating: 4.2, reviewCount: 134,
    rooms: [
      { id: 'standard', name: { vi: 'Standard Room', en: 'Standard Room', zh: '标准间' }, capacity: 2, pricePerNight: 750000, extraGuestFee: 200000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast] },
      { id: 'bungalow', name: { vi: 'Garden Bungalow', en: 'Garden Bungalow', zh: '花园平房' }, capacity: 2, pricePerNight: 1050000, extraGuestFee: 250000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.gardenview, FAC.bike] },
    ],
    reviews: [
      { author: 'Daniel (DE)', stars: 4, text: { vi: 'Giá hợp lý, hồ bơi sạch, phù hợp nghỉ ngắn ngày.', en: 'Fair prices, clean pool, good for a short stay.', zh: '价格合理，泳池干净，适合短住。' } },
    ],
  },
  'trang-an-garden': {
    address: 'Khê Hạ, Ninh Xuân, Hoa Lư District, Ninh Bình', addressZh: '宁平省华闾县宁春乡溪下村',
    intro: { vi: 'Resort nhỏ giữa vùng Ninh Hải, cách cổng Tràng An khoảng 1 phút di chuyển.', en: 'A small resort in the Ninh Hải area, about a 1-minute drive from the Tràng An gate.', zh: '位于宁海地区的小型度假村，距长安入口约1分钟车程。' },
    contact: { phone: '+84 944 716 633', email: null, website: null, facebook: null },
    checkin: '14:00', checkout: '12:00',
    rating: 4.3, reviewCount: 76,
    rooms: [
      { id: 'standard', name: { vi: 'Standard Room', en: 'Standard Room', zh: '标准间' }, capacity: 2, pricePerNight: 900000, extraGuestFee: 200000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.gardenview] },
      { id: 'family', name: { vi: 'Family Room', en: 'Family Room', zh: '家庭房' }, capacity: 4, pricePerNight: 1400000, extraGuestFee: 300000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.pool] },
    ],
    reviews: [
      { author: 'Hoa', stars: 4, text: { vi: 'Nhân viên nhiệt tình, vị trí thuận tiện tới Tràng An.', en: 'Attentive staff, convenient location for Tràng An.', zh: '员工热情，前往长安交通便利。' } },
    ],
  },
  'friendly-homestay': {
    address: 'Tam Cốc Wharf (Bến thuyền Tam Cốc), Văn Lâm, Ninh Hải, Hoa Lư, Ninh Bình', addressZh: '宁平省华闾县宁海乡文林村三谷码头',
    intro: { vi: 'Homestay gia đình ngay bến thuyền Tam Cốc, không gian ấm cúng, phù hợp khách ba lô và gia đình.', en: 'A family-run homestay right at the Tam Cốc pier, with a cosy feel suited to backpackers and families alike.', zh: '位于三谷码头的家庭式民宿，氛围温馨，适合背包客与家庭旅客。' },
    contact: { phone: null, email: null, website: null, facebook: null },
    checkin: '14:00', checkout: '11:00',
    rating: 4.7, reviewCount: 256,
    rooms: [
      { id: 'standard', name: { vi: 'Standard Room', en: 'Standard Room', zh: '标准间' }, capacity: 2, pricePerNight: 350000, extraGuestFee: 100000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast] },
      { id: 'family', name: { vi: 'Family Room', en: 'Family Room', zh: '家庭房' }, capacity: 4, pricePerNight: 550000, extraGuestFee: 150000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.balcony] },
    ],
    reviews: [
      { author: 'Léa (FR)', stars: 5, text: { vi: 'Chủ nhà thân thiện như người thân, giá rất tốt.', en: 'The hosts felt like family, and the price was excellent.', zh: '房东热情得像家人一样，价格也很实惠。' } },
    ],
  },
  'nam-cuong': {
    address: 'No. 538 Trần Hưng Đạo, Lộc Vượng Ward, Nam Định', addressZh: '南定市禄旺坊陈兴道街538号',
    intro: { vi: 'Khách sạn 4 sao trung tâm TP. Nam Định, gần Tháp Nam Định và sân vận động Thiên Trường.', en: 'A 4-star hotel in central Nam Định city, close to the Nam Định Flag Tower and Thiên Trường Stadium.', zh: '位于南定市中心的四星级酒店，靠近南定旗塔与天长体育场。' },
    contact: { phone: '+84 228 367 6888', email: 'rsvn@namcuongnamdinhotel.vn', website: null, facebook: null },
    checkin: '14:00', checkout: '12:00',
    rating: 4.3, reviewCount: 142,
    rooms: [
      { id: 'deluxe', name: { vi: 'Deluxe Double', en: 'Deluxe Double', zh: '豪华大床房' }, capacity: 2, pricePerNight: 900000, extraGuestFee: 200000, facilities: [FAC.ac, FAC.wifi, FAC.minibar] },
      { id: 'suite', name: { vi: 'Executive Suite', en: 'Executive Suite', zh: '行政套房' }, capacity: 2, pricePerNight: 1500000, extraGuestFee: 300000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.bathtub] },
    ],
    reviews: [
      { author: 'Thắng', stars: 4, text: { vi: 'Vị trí trung tâm, tiện di chuyển đi các điểm ở Nam Định.', en: 'Central location, convenient for getting around Nam Định.', zh: '位置市中心，方便前往南定各景点。' } },
    ],
  },
  'tru-hilton-namdinh': {
    intro: { vi: 'Khách sạn thuộc thương hiệu Hilton, phong cách trẻ trung, nằm ngay trung tâm TP. Nam Định.', en: 'A Hilton-brand hotel with a youthful design, located right in central Nam Định city.', zh: '希尔顿旗下年轻风格酒店，位于南定市中心。' },
    contact: { phone: null, email: null, website: 'https://www.hilton.com/en/hotels/vdhthru-tru-nam-dinh-city-centre/hotel-info', facebook: null },
    checkin: '15:00', checkout: '12:00',
    rating: 4.6, reviewCount: 167,
    rooms: [
      { id: 'standard', name: { vi: 'Standard Room', en: 'Standard Room', zh: '标准间' }, capacity: 2, pricePerNight: 1200000, extraGuestFee: 250000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.minibar] },
    ],
    reviews: [
      { author: 'Jennifer (US)', stars: 5, text: { vi: 'Sạch sẽ, hiện đại, đúng chuẩn thương hiệu quốc tế.', en: 'Clean, modern, and true to the international brand standard.', zh: '干净现代，符合国际品牌标准。' } },
    ],
  },
  'muong-thanh-hanam': {
    address: 'Khu vực Bắc cầu Hồng Phú, Phường Quang Trung, TP. Phủ Lý, Hà Nam', addressZh: '河南省府里市光中坊洪富桥北区',
    intro: { vi: 'Khách sạn 4–5 sao bên sông Đáy, thuộc chuỗi Mường Thanh, phục vụ cả khách công vụ và nghỉ dưỡng.', en: 'A 4–5 star hotel on the bank of the Đáy River, part of the Mường Thanh chain, serving both business and leisure guests.', zh: '位于沓江畔的4-5星级酒店，隶属芒清连锁，兼顾商务与休闲客群。' },
    contact: { phone: '+84 226 362 2222', email: null, website: null, facebook: null },
    checkin: '14:00', checkout: '12:00',
    rating: 4.3, reviewCount: 178,
    rooms: [
      { id: 'deluxe', name: { vi: 'Deluxe Twin', en: 'Deluxe Twin', zh: '豪华双床房' }, capacity: 2, pricePerNight: 1300000, extraGuestFee: 300000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.minibar] },
      { id: 'suite', name: { vi: 'Suite', en: 'Suite', zh: '套房' }, capacity: 3, pricePerNight: 2000000, extraGuestFee: 350000, facilities: [FAC.ac, FAC.wifi, FAC.breakfast, FAC.bathtub, FAC.spa] },
    ],
    reviews: [
      { author: 'Trang', stars: 4, text: { vi: 'Phòng rộng, có hồ bơi và sân tennis, phù hợp nghỉ cuối tuần.', en: 'Spacious rooms, a pool and a tennis court - good for a weekend stay.', zh: '房间宽敞，设有泳池和网球场，适合周末度假。' } },
    ],
  },
};

// ----- Attractions & entertainment: ticket categories, visiting guidelines, verified visitor-centre phone where available -----
const ATTRACTION_DETAILS = {
  'boat-rowing': {
    address: 'Bến thuyền Tam Cốc - Trường Yên, Xã Ninh Hải, Huyện Hoa Lư, Ninh Bình', addressZh: '宁平省华闾县宁海乡三谷-长安码头',
    guidelines: { vi: 'Nên đặt trước vào cuối tuần và mùa cao điểm; mỗi thuyền chở tối đa 2 khách cùng người chèo.', en: 'Book ahead on weekends and in peak season; each boat carries up to two guests plus the rower.', zh: '周末及旺季建议提前预订；每艘船最多可载两名乘客及一名船夫。' },
    contact: { phone: null, email: null, website: null, facebook: null },
    ticketTypes: [
      { id: 'adult', label: { vi: 'Người lớn', en: 'Adult', zh: '成人' }, price: 150000 },
      { id: 'child', label: { vi: 'Trẻ em 1–1.3m', en: 'Child 1–1.3m tall', zh: '儿童（1-1.3米）' }, price: 75000 },
    ],
    priceSource: { vi: 'Giá minh hoạ, tổng hợp công khai 2025', en: 'Illustrative price, publicly reported 2025', zh: '示例价格，2025年公开数据汇总' },
  },
  'trang-an': {
    address: 'Khu du lịch sinh thái Tràng An, Xã Ninh Hải, Huyện Hoa Lư, Ninh Bình', addressZh: '宁平省华闾县宁海乡长安生态旅游区',
    guidelines: { vi: 'Mặc trang phục gọn nhẹ, mang theo mũ/nón và nước uống; nên đặt thuyền buổi sáng sớm để tránh nắng gắt và đông khách.', en: 'Wear light clothing and bring a hat and water; book a boat in the early morning to avoid the midday heat and crowds.', zh: '建议穿轻便衣物，携带帽子和饮用水；建议清晨预订船票以避开烈日与人流高峰。' },
    contact: { phone: '02293.891.326', email: 'banquanlytrangan@gmail.com', website: 'https://www.trangandanhthang.vn', facebook: null },
    ticketTypes: [
      { id: 'adult', label: { vi: 'Người lớn (thuyền chung)', en: 'Adult (shared boat)', zh: '成人（拼船）' }, price: 250000 },
      { id: 'child', label: { vi: 'Trẻ em 1–1.3m', en: 'Child 1–1.3m tall', zh: '儿童（1-1.3米）' }, price: 120000 },
    ],
    priceSource: { vi: 'Nguồn: Bảng giá vé 2025, Trung tâm Thông tin Xúc tiến Du lịch Ninh Bình', en: 'Source: 2025 ticket price list, Ninh Bình Tourism Promotion Information Center', zh: '来源：宁平旅游推广信息中心2025年票价表' },
    rating: 4.8, reviewCount: 2140,
    reviews: [
      { author: 'Hannah (DE)', stars: 5, text: { vi: 'Cảnh đẹp đến nghẹt thở, người chèo thuyền rất chuyên nghiệp.', en: 'Breathtaking scenery, and the boat rowers were very professional.', zh: '风景美得令人屏息，船夫非常专业。' } },
      { author: 'Quân', stars: 5, text: { vi: 'Nên đi sớm để tránh đông, tip cho người chèo thuyền là nên làm.', en: 'Go early to beat the crowds - tipping the rower is customary and appreciated.', zh: '建议早去避开人群，给船夫小费是惯例。' } },
    ],
  },
  'tam-coc': {
    address: 'Bến thuyền Tam Cốc, Xã Ninh Hải, Huyện Hoa Lư, Ninh Bình', addressZh: '宁平省华闾县宁海乡三谷码头',
    guidelines: { vi: 'Mùa lúa chín (tháng 5–6) đông khách nhất; nên mặc áo chống nắng vì phần lớn hành trình không có bóng râm.', en: 'The rice-ripening season (May–June) is busiest; wear sun protection as most of the route has no shade.', zh: '稻田成熟季（5-6月）游客最多；建议做好防晒，因大部分航程无遮荫。' },
    contact: { phone: '+84.2296.270.373', email: null, website: null, facebook: null },
    ticketTypes: [
      { id: 'adult', label: { vi: 'Người lớn (thuyền chung)', en: 'Adult (shared boat)', zh: '成人（拼船）' }, price: 120000 },
      { id: 'child', label: { vi: 'Trẻ em 6–15 tuổi', en: 'Child, age 6–15', zh: '儿童（6-15岁）' }, price: 60000 },
    ],
    priceSource: { vi: 'Giá tham khảo, tổng hợp công khai 2025', en: 'Reference price, publicly reported 2025', zh: '参考价格，2025年公开数据汇总' },
    rating: 4.7, reviewCount: 1860,
    reviews: [
      { author: 'Marco (IT)', stars: 5, text: { vi: 'Đúng là "Hạ Long trên cạn", đáng đồng tiền bát gạo.', en: 'Truly "Hạ Long Bay on land" - worth every đồng.', zh: '名副其实的"陆上下龙湾"，物超所值。' } },
    ],
  },
  'hang-mua': {
    address: 'Thôn Khê Hạ, Xã Ninh Xuân, Huyện Hoa Lư, Ninh Bình', addressZh: '宁平省华闾县宁春乡溪下村',
    guidelines: { vi: 'Gần 500 bậc đá, nên mang giày thể thao và nước uống; tránh giờ trưa nắng gắt.', en: 'Nearly 500 stone steps - wear sports shoes and bring water; avoid the harshest midday sun.', zh: '近500级石阶，建议穿运动鞋并携带饮用水；避开正午烈日时段。' },
    contact: { phone: null, email: null, website: null, facebook: null },
    ticketTypes: [
      { id: 'adult', label: { vi: 'Vé vào cổng', en: 'Entrance ticket', zh: '门票' }, price: 100000 },
    ],
    priceSource: { vi: 'Giá tham khảo, tổng hợp công khai 2025', en: 'Reference price, publicly reported 2025', zh: '参考价格，2025年公开数据汇总' },
    rating: 4.6, reviewCount: 1520,
    reviews: [
      { author: 'Sophie (FR)', stars: 5, text: { vi: 'Leo hơi mệt nhưng view trên đỉnh xứng đáng từng bậc thang.', en: 'The climb is tiring, but the summit view is worth every step.', zh: '爬起来有点累，但山顶的景色值得每一级台阶。' } },
    ],
  },
  'bai-dinh': {
    address: 'Xã Gia Sinh, Huyện Gia Viễn, Ninh Bình', addressZh: '宁平省嘉远县嘉生乡',
    guidelines: { vi: 'Là nơi tâm linh - nên mặc trang phục kín đáo, giữ trật tự trong khu thờ tự.', en: 'A spiritual site - dress modestly and remain quiet inside the worship halls.', zh: '属宗教场所--请着装得体，殿内保持安静。' },
    contact: { phone: '1900 966 909', email: null, website: null, facebook: null },
    ticketTypes: [
      { id: 'cart-adult', label: { vi: 'Xe điện khứ hồi – người lớn', en: 'Round-trip electric cart – adult', zh: '电瓶车往返-成人' }, price: 100000 },
      { id: 'cart-child', label: { vi: 'Xe điện khứ hồi – trẻ em (1–1.3m)', en: 'Round-trip electric cart – child (1–1.3m)', zh: '电瓶车往返-儿童（1-1.3米）' }, price: 70000 },
    ],
    priceSource: { vi: 'Nguồn: Bảng giá vé 2025, Trung tâm Thông tin Xúc tiến Du lịch Ninh Bình (vào cửa chính miễn phí)', en: 'Source: 2025 ticket price list, Ninh Bình Tourism Promotion Information Center (main entry is free)', zh: '来源：宁平旅游推广信息中心2025年票价表（正门免费入场）' },
    rating: 4.5, reviewCount: 980,
    reviews: [
      { author: 'Linh', stars: 5, text: { vi: 'Quần thể rộng lớn, nên đi xe điện để đỡ mất sức.', en: 'A vast complex - take the electric cart to save your energy.', zh: '建筑群很大，建议乘电瓶车以节省体力。' } },
    ],
  },
  'hoa-lu': {
    address: 'Xã Trường Yên, Huyện Hoa Lư, Ninh Bình', addressZh: '宁平省华闾县长安乡',
    guidelines: { vi: 'Khu di tích ngoài trời, nên tránh giờ nắng gắt buổi trưa; có thể kết hợp tham quan trong nửa buổi.', en: 'An open-air relic site - avoid the harshest midday sun; easy to combine with a half-day visit.', zh: '露天古迹，建议避开正午烈日；适合安排半日游览。' },
    contact: { phone: '0915 299 377', email: null, website: null, facebook: null },
    ticketTypes: [
      { id: 'free', label: { vi: 'Vào cổng (miễn phí)', en: 'Entrance (free)', zh: '入场（免费）' }, price: 0 },
    ],
    priceSource: { vi: 'Nguồn: Bảng giá vé 2025, Trung tâm Thông tin Xúc tiến Du lịch Ninh Bình', en: 'Source: 2025 ticket price list, Ninh Bình Tourism Promotion Information Center', zh: '来源：宁平旅游推广信息中心2025年票价表' },
    rating: 4.5, reviewCount: 640,
    reviews: [
      { author: 'James (UK)', stars: 4, text: { vi: 'Ít người hơn Tràng An, cảm giác hoài cổ rõ rệt.', en: 'Quieter than Tràng An, with a strong sense of history.', zh: '比长安人少，历史氛围浓厚。' } },
    ],
  },
  'van-long': {
    address: 'Xã Gia Vân, Huyện Gia Viễn, Ninh Bình', addressZh: '宁平省嘉远县嘉云乡',
    guidelines: { vi: 'Giữ yên lặng trên thuyền để có cơ hội quan sát voọc mông trắng; nên đi sáng sớm hoặc chiều muộn.', en: 'Stay quiet on the boat for a chance to spot the Delacour\'s langur; early morning or late afternoon is best.', zh: '乘船时保持安静，有机会观察到白臀叶猴；建议清晨或傍晚前往。' },
    contact: { phone: null, email: null, website: null, facebook: null },
    ticketTypes: [
      { id: 'adult', label: { vi: 'Vé vào cổng', en: 'Entrance ticket', zh: '门票' }, price: 100000 },
    ],
    priceSource: { vi: 'Nguồn: Bảng giá vé 2025, Trung tâm Thông tin Xúc tiến Du lịch Ninh Bình', en: 'Source: 2025 ticket price list, Ninh Bình Tourism Promotion Information Center', zh: '来源：宁平旅游推广信息中心2025年票价表' },
    rating: 4.6, reviewCount: 410,
    reviews: [
      { author: 'Anna (SE)', stars: 5, text: { vi: 'Yên bình hơn hẳn các điểm khác, thấy được voọc quý hiếm.', en: 'Much more peaceful than the other sites, and we spotted the rare langurs.', zh: '比其他景点安静得多，还看到了珍稀叶猴。' } },
    ],
  },
  'phu-day': {
    address: 'Xã Kim Thái, Huyện Vụ Bản, Nam Định', addressZh: '南定省务本县金泰乡',
    guidelines: { vi: 'Lễ hội chính vào tháng 3 âm lịch rất đông đúc; ngày thường phù hợp để tham quan kiến trúc yên tĩnh.', en: 'The main festival in the 3rd lunar month draws huge crowds; weekdays are better for a quiet architectural visit.', zh: '农历三月的主庙会人潮拥挤；平日前往更适合安静地参观建筑。' },
    contact: { phone: null, email: null, website: null, facebook: null },
    ticketTypes: [
      { id: 'free', label: { vi: 'Vào cổng (miễn phí)', en: 'Entrance (free)', zh: '入场（免费）' }, price: 0 },
    ],
    priceSource: { vi: 'Giá tham khảo, tổng hợp công khai', en: 'Reference price, publicly reported', zh: '参考价格，公开数据汇总' },
    rating: 4.4, reviewCount: 215,
    reviews: [
      { author: 'Thảo', stars: 4, text: { vi: 'Kiến trúc đẹp, nên tránh mùa lễ hội nếu không thích đông người.', en: 'Beautiful architecture - avoid festival season if you dislike crowds.', zh: '建筑精美，若不喜人多建议避开庙会季节。' } },
    ],
  },
  'den-tran': {
    address: 'Phường Lộc Vượng, TP. Nam Định', addressZh: '南定市禄旺坊',
    guidelines: { vi: 'Lễ khai ấn đầu năm (đêm 14 tháng Giêng) rất đông; nên giữ trật tự và bảo quản tư trang.', en: 'The seal-opening ceremony (night of the 14th lunar day of Tết) draws huge crowds - stay orderly and mind your belongings.', zh: '正月十四夜开印仪式人潮极多；请保持秩序并看好随身物品。' },
    contact: { phone: null, email: null, website: null, facebook: null },
    ticketTypes: [
      { id: 'adult', label: { vi: 'Vé vào cổng', en: 'Entrance ticket', zh: '门票' }, price: 20000 },
    ],
    priceSource: { vi: 'Giá tham khảo, tổng hợp công khai', en: 'Reference price, publicly reported', zh: '参考价格，公开数据汇总' },
    rating: 4.5, reviewCount: 530,
    reviews: [
      { author: 'David (AU)', stars: 4, text: { vi: 'Ý nghĩa lịch sử sâu sắc, kiến trúc cổ kính.', en: 'Deep historical significance and venerable architecture.', zh: '历史意义深厚，古建筑庄严。' } },
    ],
  },
  'thinh-long': {
    address: 'Thị trấn Thịnh Long, Huyện Hải Hậu, Nam Định', addressZh: '南定省海后县盛龙镇',
    guidelines: { vi: 'Bãi biển mới phát triển, tiện nghi còn đơn giản; nên kiểm tra thời tiết trước khi đi vào mùa mưa bão.', en: 'A newly developing beach with still-simple amenities; check the weather before visiting in storm season.', zh: '新兴海滩，设施仍较简单；台风季节前往请先查看天气。' },
    contact: { phone: null, email: null, website: null, facebook: null },
    ticketTypes: [
      { id: 'free', label: { vi: 'Vào cổng (miễn phí)', en: 'Entrance (free)', zh: '入场（免费）' }, price: 0 },
    ],
    priceSource: { vi: 'Giá tham khảo, tổng hợp công khai', en: 'Reference price, publicly reported', zh: '参考价格，公开数据汇总' },
    rating: 4.0, reviewCount: 94,
    reviews: [
      { author: 'Ngọc', stars: 4, text: { vi: 'Biển sạch, ít người, hợp cho gia đình có trẻ nhỏ.', en: 'Clean beach, uncrowded, good for families with young kids.', zh: '海滩干净，游客不多，适合带小孩的家庭。' } },
    ],
  },
  'tam-chuc': {
    address: 'Thị trấn Ba Sao, Huyện Kim Bảng, Hà Nam', addressZh: '河南省金榜县三星镇',
    guidelines: { vi: 'Khuôn viên rất rộng - nên đi thuyền hoặc xe điện giữa các khu; mặc trang phục kín đáo khi vào điện thờ.', en: 'The grounds are vast - take the boat or electric car between areas; dress modestly inside the shrine halls.', zh: '园区占地辽阔--建议乘船或电瓶车往返各区；进入殿堂请着装得体。' },
    contact: { phone: null, email: null, website: null, facebook: null },
    ticketTypes: [
      { id: 'boat', label: { vi: 'Vé thuyền tham quan hồ', en: 'Lake boat tour ticket', zh: '游湖船票' }, price: 200000 },
      { id: 'cart', label: { vi: 'Xe điện nội khu', en: 'Internal electric cart', zh: '园内电瓶车' }, price: 90000 },
    ],
    priceSource: { vi: 'Giá tham khảo "gói trọn vé", tổng hợp công khai', en: 'Reference "full package" price, publicly reported', zh: '"全套票"参考价格，公开数据汇总' },
    rating: 4.5, reviewCount: 760,
    reviews: [
      { author: 'Li Wei (CN)', stars: 5, text: { vi: 'Quy mô hoành tráng, đi thuyền ngắm hồ rất thư giãn.', en: 'Grand in scale - the lake boat ride is very relaxing.', zh: '规模宏大，游湖船程非常放松。' } },
    ],
  },
};
