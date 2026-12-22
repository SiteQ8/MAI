// The companies and what they sell. None of them exists: the names are letters of the alphabet, and
// the prices, ratings, reviews, times, certificates and offers are sample data. Change a company in
// this file and it changes on every screen, since the sample orders point to it by its number.

const p = (id, ar, en, price, cat, more = {}) => ({ id, name: { ar, en }, price, cat, ...more });
const d = (ar, en) => ({ ar, en });

export const COMPANIES = [
  {
    id: 1, name: d('مياه ألف', 'Alif Water'), rating: 4.8, reviews: 3200, minutes: 25, minOrder: 2, featured: true,
    desc: d('مياه معبأة وقوارير وبرادات.', 'Bottled water, gallons and dispensers.'),
    hours: d('24 ساعة', '24 hours'), phone: '0000 0001', address: d('الشويخ الصناعية', 'Shuwaikh Industrial'), areas: d('كل مناطق الكويت', 'All of Kuwait'),
    certs: ['ISO 22000', 'HACCP'],
    products: [
      p(101, 'ألف 500 مل، 24 عبوة', 'Alif 500 ml, 24 bottles', 1.25, 'bottled', { oldPrice: 1.5, badge: 'offer', desc: d('حجم مناسب للتنقل والسفر', 'A handy size for travel') }),
      p(102, 'ألف 1.5 لتر، 12 عبوة', 'Alif 1.5 L, 12 bottles', 1.75, 'bottled', { badge: 'bestSeller', desc: d('للاستخدام اليومي في البيت', 'For everyday use at home') }),
      p(103, 'ألف 330 مل، 40 عبوة', 'Alif 330 ml, 40 bottles', 1.65, 'bottled', { desc: d('للمكاتب والديوانيات', 'For offices and diwaniyas') }),
      p(104, 'ألف أكواب 200 مل، 36 كوبا', 'Alif 200 ml, 36 cups', 0.95, 'bottled', { desc: d('للمناسبات والاجتماعات', 'For events and meetings') }),
      p(105, 'قارورة 18.9 لتر', '18.9 L gallon', 0.75, 'gallon', { badge: 'bestSeller', desc: d('قارورة كبيرة للبرادة', 'A large gallon for the dispenser') }),
      p(106, 'باقة 5 قوارير', '5 gallons', 3.25, 'gallon', { oldPrice: 3.75, badge: 'offer' }),
      p(107, 'برادة للماء البارد والساخن', 'Hot and cold dispenser', 42, 'dispenser', { desc: d('برادة أرضية', 'Stands on the floor') }),
      p(108, 'اشتراك شهري، 10 قوارير', 'Monthly plan, 10 gallons', 6.5, 'subscription', { badge: 'bestSeller', desc: d('توصيل كل أسبوع', 'Delivered every week') }),
      p(109, 'ألف سبورت 750 مل، 24 عبوة', 'Alif Sport 750 ml, 24 bottles', 2.1, 'bottled', { badge: 'new', desc: d('بغطاء رياضي', 'With a sport cap') }),
    ],
  },
  {
    id: 2, name: d('مياه باء', 'Baa Water'), rating: 4.9, reviews: 4100, minutes: 20, minOrder: 1.5, featured: true,
    desc: d('مياه جوفية، معبأة وفي قوارير.', 'Groundwater, in bottles and gallons.'),
    hours: d('من 7 صباحا إلى 10 مساء', '7 am to 10 pm'), phone: '0000 0002', address: d('الصليبية', 'Sulaibiya'), areas: d('كل المحافظات', 'All governorates'),
    certs: ['ISO 9001', 'ISO 22000'],
    products: [
      p(201, 'باء 500 مل، 24 عبوة', 'Baa 500 ml, 24 bottles', 1.35, 'bottled', { badge: 'bestSeller' }),
      p(202, 'باء 1.5 لتر، 12 عبوة', 'Baa 1.5 L, 12 bottles', 1.8, 'bottled', { desc: d('للاستخدام اليومي في البيت', 'For everyday use at home') }),
      p(203, 'باء 5 لترات، 4 عبوات', 'Baa 5 L, 4 bottles', 1.6, 'bottled', { desc: d('عبوة كبيرة للعائلة', 'A large bottle for the family') }),
      p(204, 'قارورة 18.9 لتر', '18.9 L gallon', 0.8, 'gallon'),
      p(205, 'باقة 10 قوارير', '10 gallons', 7, 'gallon', { oldPrice: 8, badge: 'offer' }),
      p(206, 'برادة سريعة التبريد', 'Fast-cooling dispenser', 55, 'dispenser', { badge: 'new' }),
      p(207, 'اشتراك عائلي، 15 قارورة في الشهر', 'Family plan, 15 gallons a month', 10.5, 'subscription', { desc: d('للعائلات الكبيرة', 'For large families') }),
      p(208, 'باء فوار 330 مل، 24 عبوة', 'Baa Sparkling 330 ml, 24 bottles', 2.4, 'bottled', { badge: 'new' }),
    ],
  },
  {
    id: 3, name: d('مياه جيم', 'Jeem Water'), rating: 4.7, reviews: 2500, minutes: 30, minOrder: 2, featured: true,
    desc: d('مياه معالجة بالتناضح العكسي.', 'Water treated by reverse osmosis.'),
    hours: d('من 6 صباحا إلى منتصف الليل', '6 am to midnight'), phone: '0000 0003', address: d('الري الصناعية', 'Rai Industrial'), areas: d('كل المناطق', 'All areas'),
    certs: ['ISO 22000', 'HACCP'],
    products: [
      p(301, 'جيم 500 مل، 24 عبوة', 'Jeem 500 ml, 24 bottles', 1.1, 'bottled'),
      p(302, 'جيم 1.5 لتر، 12 عبوة', 'Jeem 1.5 L, 12 bottles', 1.5, 'bottled', { badge: 'bestSeller' }),
      p(303, 'جيم 330 مل، 40 عبوة', 'Jeem 330 ml, 40 bottles', 1.4, 'bottled'),
      p(304, 'جيم 200 مل، 48 عبوة', 'Jeem 200 ml, 48 bottles', 1.2, 'bottled'),
      p(305, 'قارورة 5 جالونات', '5-gallon bottle', 0.6, 'gallon', { badge: 'bestSeller', desc: d('ترجع بعد أن تفرغ', 'Returned when empty') }),
      p(306, 'باقة 8 قوارير', '8 gallons', 4.2, 'gallon', { oldPrice: 4.8, badge: 'offer' }),
      p(307, 'برادة طاولة صغيرة', 'Small table dispenser', 28, 'dispenser', { desc: d('للمطابخ الصغيرة', 'For small kitchens') }),
    ],
  },
  {
    id: 4, name: d('مياه دال', 'Dal Water'), rating: 4.6, reviews: 1800, minutes: 35, minOrder: 2, featured: true,
    desc: d('مياه معدنية وقلوية.', 'Mineral and alkaline water.'),
    hours: d('من 8 صباحا إلى 10 مساء', '8 am to 10 pm'), phone: '0000 0004', address: d('الشويخ', 'Shuwaikh'),
    certs: ['ISO 22000'],
    products: [
      p(401, 'دال معدنية 500 مل، 24 عبوة', 'Dal Mineral 500 ml, 24 bottles', 1.3, 'bottled'),
      p(402, 'دال قلوية pH 9.5\u200f، 24 عبوة', 'Dal Alkaline pH 9.5, 24 bottles', 2.4, 'bottled', { badge: 'new' }),
      p(403, 'قارورة 18.9 لتر', '18.9 L gallon', 0.7, 'gallon'),
      p(404, 'فلتر RO بخمس مراحل', '5-stage RO filter', 35, 'filter', { desc: d('مع التركيب وصيانة سنوية', 'With installation and a yearly service') }),
      p(405, 'اشتراك شهري، 8 قوارير', 'Monthly plan, 8 gallons', 5, 'subscription'),
    ],
  },
  {
    id: 5, name: d('مياه هاء', 'Haa Water'), rating: 4.7, reviews: 2200, minutes: 25, minOrder: 1,
    desc: d('مياه معبأة، منها ما هو بلا صوديوم.', 'Bottled water, some of it with no sodium.'),
    hours: d('24 ساعة', '24 hours'), phone: '0000 0005', certs: ['ISO 22000'],
    products: [
      p(501, 'هاء 500 مل، 24 عبوة', 'Haa 500 ml, 24 bottles', 1.2, 'bottled'),
      p(502, 'هاء 1.5 لتر، 12 عبوة', 'Haa 1.5 L, 12 bottles', 1.65, 'bottled', { badge: 'bestSeller' }),
      p(503, 'هاء 5 لترات، 4 عبوات', 'Haa 5 L, 4 bottles', 1.5, 'bottled'),
      p(504, 'هاء بلا صوديوم، 24 عبوة', 'Haa Zero Sodium, 24 bottles', 1.45, 'bottled', { badge: 'new' }),
      p(505, 'قارورة 18.9 لتر', '18.9 L gallon', 0.85, 'gallon'),
    ],
  },
  {
    id: 6, name: d('مياه واو', 'Waw Water'), rating: 4.5, reviews: 3800, minutes: 30, minOrder: 3,
    desc: d('مياه معبأة واشتراكات يومية.', 'Bottled water and daily plans.'),
    hours: d('من 6 صباحا إلى 11 مساء', '6 am to 11 pm'), phone: '0000 0006', address: d('الشويخ', 'Shuwaikh'), certs: ['HACCP'],
    products: [
      p(601, 'واو 500 مل، 24 عبوة', 'Waw 500 ml, 24 bottles', 1.05, 'bottled'),
      p(602, 'واو 1.5 لتر، 12 عبوة', 'Waw 1.5 L, 12 bottles', 1.4, 'bottled'),
      p(603, 'قارورة 18.9 لتر', '18.9 L gallon', 0.55, 'gallon', { badge: 'bestSeller' }),
      p(604, 'اشتراك يومي، قارورة كل يوم', 'Daily plan, a gallon a day', 15, 'subscription', { badge: 'new' }),
    ],
  },
  {
    id: 7, name: d('مياه زاي', 'Zay Water'), rating: 4.8, reviews: 5200, minutes: 25, minOrder: 2,
    desc: d('مياه معدنية، ومنها ما هو بنكهات.', 'Mineral water, some of it flavoured.'),
    hours: d('24 ساعة', '24 hours'), phone: '0000 0007', certs: ['ISO 22000'],
    products: [
      p(701, 'زاي 500 مل، 24 عبوة', 'Zay 500 ml, 24 bottles', 1.4, 'bottled', { badge: 'bestSeller' }),
      p(702, 'زاي 1.5 لتر، 12 عبوة', 'Zay 1.5 L, 12 bottles', 1.85, 'bottled'),
      p(703, 'زاي 330 مل، 40 عبوة', 'Zay 330 ml, 40 bottles', 1.75, 'bottled'),
      p(704, 'زاي بنكهات 500 مل', 'Zay, flavoured, 500 ml', 0.25, 'bottled', { badge: 'new', desc: d('ليمون وتوت وفراولة', 'Lemon, berry and strawberry') }),
      p(705, 'قارورة 18.9 لتر', '18.9 L gallon', 0.9, 'gallon'),
    ],
  },
  {
    id: 8, name: d('فلاتر طاء', 'Taa Filters'), rating: 4.6, reviews: 980, days: d('من يومين إلى 3 أيام', '2 to 3 days'), minOrder: 15,
    desc: d('فلاتر وأنظمة تنقية للمنازل والشركات.', 'Filters and purification systems for homes and businesses.'),
    hours: d('من 9 صباحا إلى 6 مساء', '9 am to 6 pm'), phone: '0000 0008', address: d('السالمية', 'Salmiya'), certs: ['ISO 9001'],
    products: [
      p(801, 'فلتر RO بسبع مراحل', '7-stage RO filter', 65, 'filter', { badge: 'bestSeller', desc: d('مع التركيب', 'With installation') }),
      p(802, 'فلتر بخمس مراحل', '5-stage filter', 38, 'filter', { desc: d('للشقق', 'For apartments') }),
      p(803, 'فلتر بثلاث مراحل للمطبخ', '3-stage kitchen filter', 22, 'filter', { oldPrice: 28, badge: 'offer' }),
      p(804, 'جهاز تحلية مركزي للفيلا', 'Central treatment system for a villa', 350, 'filter', { badge: 'new' }),
      p(805, 'صيانة سنوية مع الفلاتر', 'Yearly service with filters', 25, 'subscription', { desc: d('تبديل الفلاتر كل 6 أشهر', 'Filters changed every 6 months') }),
      p(806, 'حامل قوارير ستانلس ستيل', 'Stainless steel gallon stand', 12, 'accessories'),
    ],
  },
  {
    id: 9, name: d('متجر ياء', 'Yaa Shop'), rating: 4.5, reviews: 1500, days: d('4 ساعات', '4 hours'), minOrder: 5,
    desc: d('متجر إلكتروني للمياه المستوردة.', 'An online shop for imported water.'),
    hours: d('24 ساعة على الموقع', '24 hours online'), phone: '0000 0009', certs: [],
    products: [
      p(901, 'مياه جبلية مستوردة 500 مل، 24 عبوة', 'Imported mountain water 500 ml, 24 bottles', 4.5, 'bottled', { badge: 'new' }),
      p(902, 'مياه ينابيع مستوردة 500 مل، 24 عبوة', 'Imported spring water 500 ml, 24 bottles', 3.8, 'bottled'),
      p(903, 'مياه مستوردة في زجاج 800 مل، 12 عبوة', 'Imported water in glass 800 ml, 12 bottles', 5.5, 'bottled'),
      p(904, 'مياه فوارة مستوردة 330 مل، 24 عبوة', 'Imported sparkling water 330 ml, 24 bottles', 4.2, 'bottled'),
      p(905, 'مياه معدنية مستوردة 500 مل، 24 عبوة', 'Imported mineral water 500 ml, 24 bottles', 4, 'bottled'),
    ],
  },
  {
    id: 10, name: d('مياه كاف', 'Kaf Water'), rating: 4.4, reviews: 750, minutes: 35, minOrder: 2,
    desc: d('مياه معبأة في الكويت.', 'Water bottled in Kuwait.'),
    hours: d('من 7 صباحا إلى 9 مساء', '7 am to 9 pm'), phone: '0000 0010', certs: [],
    products: [
      p(1001, 'كاف 500 مل، 24 عبوة', 'Kaf 500 ml, 24 bottles', 0.95, 'bottled', { badge: 'bestSeller' }),
      p(1002, 'كاف 1.5 لتر، 12 عبوة', 'Kaf 1.5 L, 12 bottles', 1.2, 'bottled'),
      p(1003, 'قارورة 18.9 لتر', '18.9 L gallon', 0.5, 'gallon'),
      p(1004, 'باقة 10 قوارير', '10 gallons', 4.5, 'gallon', { oldPrice: 5, badge: 'offer' }),
    ],
  },
];

export const CATEGORIES = ['bottled', 'gallon', 'filter', 'dispenser', 'subscription', 'accessories'];

// ---- the sample account
export const USER = {
  name: d('سالم', 'Salem'), points: 2450, nextLevel: 5000, totalOrders: 47, saved: 28.75,
  address: d('السالمية، قطعة 12، شارع عمان', 'Salmiya, Block 12, Oman Street'),
};

export const ORDERS = [
  { id: 'ORD-2847', company: 1, items: 3, total: 4.75, status: 'onTheWay', step: 3 },
  { id: 'ORD-2831', company: 2, items: 1, total: 12, status: 'delivered', step: 4 },
  { id: 'ORD-2815', company: 3, items: 5, total: 8.25, status: 'delivered', step: 4 },
];

export const NOTICES = [
  { id: 1, icon: 'box', title: d('طلبك في الطريق', 'Your order is on the way'), body: d('السائق على بعد 10 دقائق', 'The driver is 10 minutes away'), time: d('قبل 5 دقائق', '5 min ago') },
  { id: 2, icon: 'star', title: d('أضيفت 50 نقطة إلى رصيدك', '50 points were added'), body: d('من طلبك الأخير', 'From your last order'), time: d('قبل ساعتين', '2 hours ago') },
];

export const TIPS = [
  d('احفظ الماء بعيدا عن الشمس، ولا تتركه في السيارة وقت الحر.', 'Keep water out of the sun, and do not leave it in the car in hot weather.'),
  d('انظر إلى تاريخ الإنتاج قبل أن تستلم الكرتون.', 'Check the production date before you accept the carton.'),
  d('نظف البرادة من الداخل كل بضعة أشهر.', 'Clean the inside of the dispenser every few months.'),
  d('بدل شمعات الفلتر في الموعد المكتوب في كتيبه.', 'Change the filter cartridges when the manual says so.'),
  d('امسح فوهة القارورة قبل أن تركبها على البرادة.', 'Wipe the neck of the gallon before you put it on the dispenser.'),
  d('اطلب القارورة التالية قبل أن تنتهي التي تستخدمها.', 'Order the next gallon before the one in use runs out.'),
];

export const AREAS = [
  { ...d('العاصمة', 'Capital'), from: 20, to: 30, places: d('شرق والمرقاب ودسمان', 'Sharq, Mirqab and Dasman') },
  { ...d('حولي', 'Hawalli'), from: 25, to: 35, places: d('السالمية والجابرية ومشرف وبيان', 'Salmiya, Jabriya, Mishref and Bayan') },
  { ...d('الفروانية', 'Farwaniya'), from: 30, to: 40, places: d('خيطان وجليب الشيوخ والعارضية', 'Khaitan, Jleeb Al-Shuyoukh and Ardiya') },
  { ...d('الأحمدي', 'Ahmadi'), from: 30, to: 45, places: d('المنقف والمهبولة والفنطاس وأبو حليفة', 'Mangaf, Mahboula, Fintas and Abu Halifa') },
  { ...d('الجهراء', 'Jahra'), from: 35, to: 50, places: d('الصليبية والدوحة والنسيم', 'Sulaibiya, Doha and Naseem') },
  { ...d('مبارك الكبير', 'Mubarak Al-Kabeer'), from: 25, to: 40, places: d('صباح السالم والقرين والعدان', 'Sabah Al-Salem, Qurain and Adan') },
];
