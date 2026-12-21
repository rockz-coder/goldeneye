/**
 * Goldeneye: demo content for `npm run seed` (English + Bangla), taken from the
 * Green Valley design and adapted for Flat and Hotel.
 * `l(en, bn)` marks a translated text; the seed writes English first, then Bangla.
 */

export type L = { __l: true; en: string; bn: string }
export const l = (en: string, bn: string): L => ({ __l: true, en, bn })

/**
 * Demo images. `file` is looked for in `.seed-images/` (design photos, git-ignored);
 * if it is missing, `fallback` from the template's own seed images is used.
 */
export const demoImages = {
  aerial: {
    file: 'aerial.jpg',
    fallback: 'image-hero1.webp',
    alt: 'Demo · aerial view of plots and roads',
  },
  masterplan: {
    file: 'masterplan.jpg',
    fallback: 'image-post2.webp',
    alt: 'Demo · township master plan',
  },
  towers: {
    file: 'towers.jpg',
    fallback: 'image-post1.webp',
    alt: 'Demo · lakeside apartment towers',
  },
  villa: { file: 'villa.jpg', fallback: 'image-post3.webp', alt: 'Demo · villa at dusk' },
  interior: {
    file: 'interior.jpg',
    fallback: 'image-post2.webp',
    alt: 'Demo · apartment interior',
  },
  tower: { file: 'tower.jpg', fallback: 'image-post1.webp', alt: 'Demo · tower at sunset' },
  family: { file: 'family.jpg', fallback: 'image-post3.webp', alt: 'Demo · a family at home' },
} as const
export type ImageKey = keyof typeof demoImages

type Img = { __img: ImageKey }
export const img = (key: ImageKey): Img => ({ __img: key })
/** A reference to a demo gallery tag, replaced by its id when seeding. */
export const tagRef = (key: string) => ({ __tag: key })
/** The demo PDF (used for paperwork View buttons and checklists). */
export const demoPdf = { __pdf: true }

export const demoGalleryTags = [
  { key: 'aerial', title: l('Aerial', 'আকাশ থেকে'), sortOrder: 10 },
  { key: 'exterior', title: l('Exterior', 'বাইরের দৃশ্য'), sortOrder: 20 },
  { key: 'interior', title: l('Interior', 'ভেতরের দৃশ্য'), sortOrder: 30 },
  { key: 'construction', title: l('Construction', 'নির্মাণ'), sortOrder: 40 },
  { key: 'handover', title: l('Handover', 'হস্তান্তর'), sortOrder: 50 },
] as const

/** A reference to a demo category, replaced by its id when seeding. */
export const catRef = (key: string) => ({ __cat: key })

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */

export const demoCategories = [
  {
    key: 'land-3',
    baseType: 'land',
    title: l('3 Katha Plot', '৩ কাঠা প্লট'),
    chipLabel: l('3K', '৩K'),
    sizeSq: 2160,
    facing: l('South', 'দক্ষিণ'),
    roadFt: 25,
    price: 12000000,
    cornerPremium: false,
    status: 'available',
  },
  {
    key: 'land-5',
    baseType: 'land',
    title: l('5 Katha Plot', '৫ কাঠা প্লট'),
    chipLabel: l('5K', '৫K'),
    sizeSq: 3600,
    facing: l('North', 'উত্তর'),
    roadFt: 40,
    price: 20000000,
    cornerPremium: false,
    status: 'available',
  },
  {
    key: 'land-10',
    baseType: 'land',
    title: l('10 Katha Plot', '১০ কাঠা প্লট'),
    chipLabel: l('10K', '১০K'),
    sizeSq: 7200,
    facing: l('East', 'পূর্ব'),
    roadFt: 40,
    price: 40000000,
    cornerPremium: false,
    status: 'available',
  },
  {
    key: 'flat-1200',
    baseType: 'flat',
    title: l('1200 sqft Apartment', '১২০০ বর্গফুট অ্যাপার্টমেন্ট'),
    chipLabel: l('1200', '১২০০'),
    sizeSq: 1200,
    facing: l('South', 'দক্ষিণ'),
    price: 9600000,
    bedrooms: 3,
    bathrooms: 3,
    status: 'available',
  },
  {
    key: 'flat-1500',
    baseType: 'flat',
    title: l('1500 sqft Apartment', '১৫০০ বর্গফুট অ্যাপার্টমেন্ট'),
    chipLabel: l('1500', '১৫০০'),
    sizeSq: 1500,
    facing: l('North', 'উত্তর'),
    price: 12000000,
    bedrooms: 3,
    bathrooms: 4,
    status: 'available',
  },
  {
    key: 'hotel-studio',
    baseType: 'hotel',
    title: l('Studio room', 'স্টুডিও রুম'),
    chipLabel: l('Studio', 'স্টুডিও'),
    sizeSq: 450,
    facing: l('Hill view', 'পাহাড়মুখী'),
    price: 4500000,
    status: 'available',
  },
  {
    key: 'hotel-suite',
    baseType: 'hotel',
    title: l('Sea-view suite', 'সমুদ্রমুখী স্যুট'),
    chipLabel: l('Suite', 'স্যুট'),
    sizeSq: 750,
    facing: l('Sea view', 'সমুদ্রমুখী'),
    price: 8000000,
    status: 'available',
  },
] as const
export type CategoryKey = (typeof demoCategories)[number]['key']

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

const paperworkItems = (kind: 'land' | 'flat' | 'hotel') => [
  {
    title:
      kind === 'land'
        ? l('RAJUK layout approval', 'রাজউক লে-আউট অনুমোদন')
        : l('RAJUK building approval', 'রাজউক ভবন নকশা অনুমোদন'),
    description: l('Ref [____]', 'রেফ [____]'),
    status: 'verified',
    file: demoPdf,
  },
  {
    title: l('CS · SA · RS · BS khatian', 'সিএস · এসএ · আরএস · বিএস খতিয়ান'),
    status: 'verified',
    file: demoPdf,
  },
  {
    title: l('25-year title chain', '২৫ বছরের মালিকানা ধারাবাহিকতা'),
    description: l('Verified by [Law firm]', '[আইন প্রতিষ্ঠান] কর্তৃক যাচাইকৃত'),
    status: 'verified',
    file: demoPdf,
  },
  { title: l('Mutation & DCR', 'নামজারি ও ডিসিআর'), status: 'verified', file: demoPdf },
  kind === 'land'
    ? {
        title: l('Soil test report', 'মাটি পরীক্ষার রিপোর্ট'),
        description: l('All 6 blocks', '৬টি ব্লকেরই'),
        status: 'verified',
        file: demoPdf,
      }
    : {
        title: l('Structural design (BNBC)', 'কাঠামোগত নকশা (বিএনবিসি)'),
        description: l('Signed by the structural engineer', 'কাঠামো প্রকৌশলীর স্বাক্ষরসহ'),
        status: 'verified',
        file: demoPdf,
      },
  {
    title: l('Non-encumbrance certificate', 'দায়মুক্তি সনদ'),
    description: l('No liens or loans', 'কোনো দায় বা ঋণ নেই'),
    status: 'verified',
    file: demoPdf,
  },
]

const paymentPlans = (unit: string, unitBn: string) => [
  {
    label: l('One-time payment', 'এককালীন পরিশোধ'),
    title: l('5% discount', '৫% ছাড়'),
    months: 2,
    bookingPercent: 10,
    adjustment: 'discount',
    adjustmentPercent: 5,
    description: l(
      'Full payment within 60 days of booking.',
      'বুকিংয়ের ৬০ দিনের মধ্যে সম্পূর্ণ পরিশোধ।',
    ),
  },
  {
    label: l('Most chosen', 'সবচেয়ে জনপ্রিয়'),
    title: l('24 months', '২৪ মাস'),
    months: 24,
    bookingPercent: 10,
    adjustment: 'none',
    highlighted: true,
    description: l(
      `10% booking, 20% down, the rest of the ${unit} price in 24 interest-free instalments.`,
      `১০% বুকিং, ২০% ডাউন পেমেন্ট, ${unitBn}র বাকি দাম ২৪টি সুদমুক্ত কিস্তিতে।`,
    ),
  },
  {
    label: l('NRB flexi plan', 'প্রবাসী ফ্লেক্সি প্ল্যান'),
    title: l('48 months', '৪৮ মাস'),
    months: 48,
    bookingPercent: 10,
    adjustment: 'extra',
    adjustmentPercent: 5,
    description: l(
      'Quarterly payments timed to your remittance cycle.',
      'আপনার রেমিট্যান্সের সময় অনুযায়ী ত্রৈমাসিক কিস্তি।',
    ),
  },
]

const stats = [
  { value: '17', label: l('years', 'বছর') },
  { value: '12', label: l('handed over', 'হস্তান্তরিত') },
  { value: '2,500+', label: l('families', 'পরিবার') },
]

/* ------------------------------------------------------------------ */
/* LAND template (Green Valley design)                                 */
/* ------------------------------------------------------------------ */

/**
 * Demo 3D tours (public Matterport sample spaces) until the owner uploads their own.
 * Flat: a 3-bedroom apartment. Land: a site walk. Hotel: off (no tour yet).
 */
export const DEMO_TOUR_FLAT = 'https://my.matterport.com/show/?m=2d4qKTnekg7'
export const DEMO_TOUR_LAND = 'https://my.matterport.com/show/?m=SxQL3iGyoDo'

export const flatTour = {
  blockType: 'virtualTour',
  enabled: true,
  heading: l('Walk through a 3-bedroom flat', '৩ বেডরুমের ফ্ল্যাট ঘুরে দেখুন'),
  text: l(
    'A 360° tour of a finished 3-bedroom home. Walk room to room, open the floor plan or the dollhouse view — from your phone or laptop.',
    'একটি তৈরি ৩ বেডরুমের বাড়ির ৩৬০° ট্যুর। ঘর থেকে ঘরে হাঁটুন, ফ্লোর প্ল্যান বা ডলহাউস ভিউ খুলুন — ফোন বা ল্যাপটপ থেকেই।',
  ),
  tourUrl: DEMO_TOUR_FLAT,
  buttonLabel: l('Start the 3D tour', '৩ডি ট্যুর শুরু করুন'),
  rooms: [
    ['Living & dining', 'বসার ও খাবার ঘর'],
    ['Kitchen', 'রান্নাঘর'],
    ['3 bedrooms', '৩টি বেডরুম'],
    ['2 bathrooms', '২টি বাথরুম'],
    ['Balcony', 'বারান্দা'],
  ].map(([en, bn]) => ({ label: l(en, bn) })),
}

export const landTour = {
  blockType: 'virtualTour',
  enabled: true,
  heading: l('Walk the site in 3D', 'সাইটটি ৩ডি-তে ঘুরে দেখুন'),
  text: l(
    'A 360° walk around the project site — roads, plots and the work on the ground, before you visit.',
    'প্রকল্পের সাইটে ৩৬০° হাঁটা — রাস্তা, প্লট ও মাঠের কাজ, ভিজিটের আগেই।',
  ),
  tourUrl: DEMO_TOUR_LAND,
  buttonLabel: l('Start the site tour', 'সাইট ট্যুর শুরু করুন'),
  rooms: [
    ['Entrance road', 'প্রবেশ সড়ক'],
    ['Plots', 'প্লট'],
    ['Work on site', 'সাইটের কাজ'],
  ].map(([en, bn]) => ({ label: l(en, bn) })),
}

export const hotelTour = { blockType: 'virtualTour', enabled: false }

export const landSections = [
  landTour,
  {
    blockType: 'masterPlan',
    enabled: true,
    heading: l('Master plan', 'মাস্টার প্ল্যান'),
    image: img('masterplan'),
    caption: l(
      'Master plan with six blocks around a central lake',
      'কেন্দ্রীয় লেকের চারপাশে ছয় ব্লকের মাস্টার প্ল্যান',
    ),
    hotspots: [
      {
        marker: '1',
        label: l('Central lake park', 'কেন্দ্রীয় লেক পার্ক'),
        x: 46,
        y: 46,
        note: l(
          '3 acres with a jogging loop, open to all residents.',
          '৩ একরের পার্ক ও জগিং ট্র্যাক, সব বাসিন্দার জন্য উন্মুক্ত।',
        ),
      },
      {
        marker: 'A',
        label: l('Block A · lakeside', 'ব্লক এ · লেকের পাশে'),
        x: 30,
        y: 22,
        note: l(
          '5 & 10 katha plots on the 40-ft avenue. ৳45 Lakh / katha.',
          '৪০ ফুট অ্যাভিনিউতে ৫ ও ১০ কাঠার প্লট। ৳৪৫ লাখ / কাঠা।',
        ),
      },
      {
        marker: 'D',
        label: l('Block D · family block', 'ব্লক ডি · পারিবারিক ব্লক'),
        x: 70,
        y: 76,
        note: l(
          'Beside the school plot and mosque. ৳40 Lakh / katha.',
          'স্কুল প্লট ও মসজিদের পাশে। ৳৪০ লাখ / কাঠা।',
        ),
      },
      {
        marker: '2',
        label: l('Main gate & shops', 'প্রধান ফটক ও দোকান'),
        x: 20,
        y: 82,
        note: l(
          'Gated entry, security post and commercial strip.',
          'নিরাপত্তাসহ প্রবেশপথ ও বাণিজ্যিক সারি।',
        ),
      },
    ],
    brochureLabel: l('Download brochure (PDF)', 'ব্রোশিওর ডাউনলোড (পিডিএফ)'),
    brochureText: l(
      '32 pages: master plan, plot price list, documents and payment plans. We’ll send it to your WhatsApp too.',
      '৩২ পৃষ্ঠা: মাস্টার প্ল্যান, প্লটের মূল্যতালিকা, কাগজপত্র ও পেমেন্ট প্ল্যান। আপনার হোয়াটসঅ্যাপেও পাঠানো হবে।',
    ),
  },
  {
    blockType: 'plotLayouts',
    enabled: true,
    heading: l('Plot layouts', 'প্লট লে-আউট'),
    items: [
      {
        tabLabel: l('3 katha', '৩ কাঠা'),
        frontFt: 36,
        depthFt: 60,
        buildable: l('≈ 1,300 sqft / floor', '≈ ১,৩০০ বর্গফুট / তলা'),
        roadLabel: l('25 ft road', '২৫ ফুট রাস্তা'),
        size: l('2,160 sqft', '২,১৬০ বর্গফুট'),
        home: l('4–5 storey family home', '৪–৫ তলা পারিবারিক বাড়ি'),
        far: l('FAR 2.75 · 60% coverage', 'এফএআর ২.৭৫ · ৬০% কভারেজ'),
        category: catRef('land-3'),
      },
      {
        tabLabel: l('5 katha', '৫ কাঠা'),
        frontFt: 50,
        depthFt: 72,
        buildable: l('≈ 2,100 sqft / floor', '≈ ২,১০০ বর্গফুট / তলা'),
        roadLabel: l('40 ft avenue', '৪০ ফুট অ্যাভিনিউ'),
        size: l('3,600 sqft', '৩,৬০০ বর্গফুট'),
        home: l('6-storey or duplex villa', '৬ তলা বা ডুপ্লেক্স ভিলা'),
        far: l('FAR 3.0 · 60% coverage', 'এফএআর ৩.০ · ৬০% কভারেজ'),
        category: catRef('land-5'),
      },
      {
        tabLabel: l('10 katha', '১০ কাঠা'),
        frontFt: 80,
        depthFt: 90,
        buildable: l('≈ 4,300 sqft / floor', '≈ ৪,৩০০ বর্গফুট / তলা'),
        roadLabel: l('40 ft avenue', '৪০ ফুট অ্যাভিনিউ'),
        size: l('7,200 sqft', '৭,২০০ বর্গফুট'),
        home: l('Villa with garden or 8-storey', 'বাগানসহ ভিলা বা ৮ তলা'),
        far: l('FAR 3.25 · 55% coverage', 'এফএআর ৩.২৫ · ৫৫% কভারেজ'),
        category: catRef('land-10'),
      },
    ],
  },
  {
    blockType: 'gallery',
    enabled: true,
    heading: l('Gallery', 'গ্যালারি'),
    images: [
      {
        image: img('aerial'),
        caption: l('Aerial view of plots and roads', 'প্লট ও রাস্তার আকাশ থেকে দৃশ্য'),
        tag: tagRef('aerial'),
        size: 'large',
      },
      {
        image: img('masterplan'),
        caption: l('Master plan rendering', 'মাস্টার প্ল্যানের রেন্ডারিং'),
        tag: tagRef('aerial'),
        size: 'normal',
      },
      {
        image: img('towers'),
        caption: l('Lake park concept', 'লেক পার্কের ধারণাচিত্র'),
        tag: tagRef('exterior'),
        size: 'normal',
      },
      {
        image: img('villa'),
        caption: l('Sample villa built on a 10 katha plot', '১০ কাঠা প্লটে নির্মিত নমুনা ভিলা'),
        tag: tagRef('exterior'),
        size: 'normal',
      },
      {
        image: img('interior'),
        caption: l('Sample villa interior', 'নমুনা ভিলার ভেতর'),
        tag: tagRef('interior'),
        size: 'wide',
      },
      {
        image: img('aerial'),
        caption: l('Demarcated plots ready for handover', 'হস্তান্তরের জন্য প্রস্তুত সীমানা চিহ্নিত প্লট'),
        tag: tagRef('handover'),
        size: 'normal',
      },
    ],
    videoTitle: l('Fly over the township', 'টাউনশিপের উপর দিয়ে উড়ে দেখুন'),
    videoText: l(
      'A 3-minute drone film shot in October 2026, plus a 360° walk of the lake park.',
      'অক্টোবর ২০২৬-এ ধারণ করা ৩ মিনিটের ড্রোন ভিডিও ও লেক পার্কের ৩৬০° ভ্রমণ।',
    ),
    videoUrl: 'https://www.youtube.com/',
    tourUrl: 'https://www.google.com/maps',
    videoPoster: img('aerial'),
  },
  {
    blockType: 'constructionProgress',
    enabled: true,
    heading: l('Construction progress', 'নির্মাণ অগ্রগতি'),
    overallPercent: 80,
    statusNote: l('ahead of schedule', 'নির্ধারিত সময়ের আগে'),
    stages: [
      {
        title: l('Main avenue paving complete', 'প্রধান অ্যাভিনিউ পাকা সম্পন্ন'),
        status: 'inProgress',
        date: '2026-10-22T00:00:00.000Z',
        text: l(
          'All 40-ft roads paved; street lights energised in Blocks A–C. Lake park planting 60% done.',
          'সব ৪০ ফুট রাস্তা পাকা; ব্লক এ–সি-তে রাস্তার বাতি চালু। লেক পার্কে গাছ লাগানো ৬০% সম্পন্ন।',
        ),
        photo: img('aerial'),
      },
      {
        title: l('Underground utilities laid', 'ভূগর্ভস্থ ইউটিলিটি স্থাপন'),
        status: 'done',
        date: '2026-06-01T00:00:00.000Z',
        text: l(
          'DESCO-approved electricity and water lines installed before paving — no road cutting later.',
          'রাস্তা পাকার আগেই ডেসকো অনুমোদিত বিদ্যুৎ ও পানির লাইন — পরে রাস্তা কাটতে হবে না।',
        ),
        photo: img('masterplan'),
      },
      {
        title: l('Land filling & compaction', 'মাটি ভরাট ও কম্প্যাকশন'),
        status: 'done',
        date: '2025-08-01T00:00:00.000Z',
        text: l(
          'Filled to 2 ft above the highest recorded flood level, with soil-test reports for every block.',
          'সর্বোচ্চ বন্যার স্তরের ২ ফুট উপরে ভরাট, প্রতিটি ব্লকের মাটি পরীক্ষার রিপোর্টসহ।',
        ),
      },
      {
        title: l('Plot handover & registration', 'প্লট হস্তান্তর ও রেজিস্ট্রেশন'),
        status: 'upcoming',
        date: '2027-06-01T00:00:00.000Z',
        text: l(
          'Boundary pillars, demarcation certificate and registered deed for every plot.',
          'প্রতিটি প্লটে সীমানা খুঁটি, সীমানা সনদ ও রেজিস্ট্রি দলিল।',
        ),
      },
    ],
  },
  {
    blockType: 'location',
    enabled: true,
    heading: l('Location & neighbourhood', 'অবস্থান ও আশপাশ'),
    address: l('Kanchan, Purbachal New Town, Dhaka', 'কাঞ্চন, পূর্বাচল নতুন শহর, ঢাকা'),
    latitude: 23.8414,
    longitude: 90.5146,
    nearbyPlaces: [
      {
        name: l('300-ft Expressway', '৩০০ ফুট এক্সপ্রেসওয়ে'),
        distance: l('1.8 km', '১.৮ কিমি'),
        note: l('Road · 5 min drive', 'সড়ক · ৫ মিনিট'),
      },
      {
        name: l('International school (planned)', 'আন্তর্জাতিক স্কুল (পরিকল্পিত)'),
        distance: l('2.5 km', '২.৫ কিমি'),
        note: l('Education · 7 min drive', 'শিক্ষা · ৭ মিনিট'),
      },
      {
        name: l('General hospital', 'জেনারেল হাসপাতাল'),
        distance: l('4.0 km', '৪.০ কিমি'),
        note: l('Health · 10 min drive', 'স্বাস্থ্য · ১০ মিনিট'),
      },
      {
        name: l('Kuril / Jamuna Future Park', 'কুড়িল / যমুনা ফিউচার পার্ক'),
        distance: l('14 km', '১৪ কিমি'),
        note: l('Shopping · 25 min drive', 'কেনাকাটা · ২৫ মিনিট'),
      },
      {
        name: l('Hazrat Shahjalal Airport', 'হযরত শাহজালাল বিমানবন্দর'),
        distance: l('16 km', '১৬ কিমি'),
        note: l('Travel · 30 min drive', 'যাতায়াত · ৩০ মিনিট'),
      },
    ],
  },
  {
    blockType: 'paperwork',
    enabled: true,
    heading: l('The paperwork, out in the open.', 'সব কাগজপত্র, খোলামেলা।'),
    eyebrow: l('Specifications & legal', 'স্পেসিফিকেশন ও আইনি'),
    checklist: demoPdf,
    checklistLabel: l('Buyer’s checklist (PDF)', 'ক্রেতার চেকলিস্ট (পিডিএফ)'),
    items: paperworkItems('land'),
  },
  {
    blockType: 'paymentPlans',
    enabled: true,
    heading: l('Payment plans', 'পেমেন্ট প্ল্যান'),
    plans: paymentPlans('plot', 'প্লট'),
    note: l(
      'Land loans available from Northbridge Bank, Delta Home Finance and Riverline Bank (placeholder partners).',
      'নর্থব্রিজ ব্যাংক, ডেল্টা হোম ফাইন্যান্স ও রিভারলাইন ব্যাংক থেকে জমি ঋণ পাওয়া যায় (উদাহরণ)।',
    ),
  },
  {
    blockType: 'whyBuy',
    enabled: true,
    heading: l('Why Purbachal, why now', 'কেন পূর্বাচল, কেন এখন'),
    points: [
      {
        text: l(
          'Dhaka’s largest planned new town, connected by the 300-ft expressway.',
          'ঢাকার সবচেয়ে বড় পরিকল্পিত নতুন শহর, ৩০০ ফুট এক্সপ্রেসওয়ে দিয়ে যুক্ত।',
        ),
      },
      {
        text: l(
          'Planned metro rail and diplomatic zone nearby (government plans; timelines may change).',
          'কাছেই পরিকল্পিত মেট্রোরেল ও কূটনৈতিক এলাকা (সরকারি পরিকল্পনা; সময় বদলাতে পারে)।',
        ),
      },
      {
        text: l(
          'Ready infrastructure means you can build immediately — no waiting for roads.',
          'প্রস্তুত অবকাঠামো, তাই এখনই নির্মাণ শুরু করা যায় — রাস্তার অপেক্ষা নেই।',
        ),
      },
      {
        text: l(
          'Price-trend data: [add verified Purbachal land-price figures].',
          'মূল্যপ্রবণতা: [যাচাইকৃত পূর্বাচলের জমির দাম যোগ করুন]।',
        ),
      },
    ],
    testimonial: {
      label: l('From Green Valley owners', 'গ্রিন ভ্যালির মালিকদের কথা'),
      quote: l(
        'Clean title, clear boundaries and roads already built. The first plot in my family that didn’t come with a court case.',
        'পরিষ্কার মালিকানা, স্পষ্ট সীমানা আর তৈরি রাস্তা। আমাদের পরিবারের প্রথম প্লট যেটা নিয়ে কোনো মামলা হয়নি।',
      ),
      name: l('Dr. Nasreen Akter', 'ডা. নাসরীন আক্তার'),
      role: l('5 katha, Block A', '৫ কাঠা, ব্লক এ'),
    },
    stats,
  },
  {
    blockType: 'holdPlot',
    enabled: true,
    heading: l('Hold a plot for 72 hours, free.', '৭২ ঘণ্টার জন্য প্লট ধরে রাখুন, বিনামূল্যে।'),
    text: l(
      'Leave your name and phone. We keep the plot for you while you visit.',
      'নাম ও ফোন নম্বর দিন। আপনি দেখতে আসা পর্যন্ত প্লটটি রাখা হবে।',
    ),
    holdHours: 72,
    buttonLabel: l('Hold this plot', 'প্লটটি ধরে রাখুন'),
  },
  {
    blockType: 'faq',
    enabled: true,
    heading: l('FAQ', 'সাধারণ প্রশ্ন'),
    items: [
      {
        question: l('When can I start building my house?', 'কখন বাড়ি নির্মাণ শুরু করতে পারব?'),
        answer: l(
          'As soon as your plot is registered in your name. Utilities are already underground, so you only need your building plan approved.',
          'প্লট আপনার নামে রেজিস্ট্রি হওয়ার পরপরই। ইউটিলিটি লাইন আগেই মাটির নিচে বসানো, তাই শুধু ভবনের নকশা অনুমোদন লাগবে।',
        ),
      },
      {
        question: l('Is the corner premium negotiable?', 'কর্নার প্রিমিয়াম কি আলোচনাসাপেক্ষ?'),
        answer: l(
          'The 10% corner premium is fixed across all buyers. You can choose a non-corner plot in the same block instead.',
          '১০% কর্নার প্রিমিয়াম সবার জন্য নির্দিষ্ট। চাইলে একই ব্লকে নন-কর্নার প্লট বেছে নিতে পারেন।',
        ),
      },
      {
        question: l(
          'Can I see the land documents before booking?',
          'বুকিংয়ের আগে কি জমির কাগজপত্র দেখা যাবে?',
        ),
        answer: l(
          'Yes. Every document listed above is shared with you and your lawyer before you pay booking money.',
          'হ্যাঁ। বুকিং মানি দেওয়ার আগেই উপরের সব কাগজ আপনাকে ও আপনার আইনজীবীকে দেখানো হয়।',
        ),
      },
      {
        question: l('What are the registration costs?', 'রেজিস্ট্রেশন খরচ কত?'),
        answer: l(
          'Government registration fees, stamp duty and taxes are paid by the buyer at registration. We give you a written estimate with your price sheet.',
          'সরকারি রেজিস্ট্রেশন ফি, স্ট্যাম্প ডিউটি ও কর ক্রেতা রেজিস্ট্রেশনের সময় দেন। মূল্যতালিকার সঙ্গে লিখিত হিসাব দেওয়া হয়।',
        ),
      },
    ],
  },
  {
    blockType: 'relatedProjects',
    enabled: true,
    heading: l('You may also like', 'আপনার আরও পছন্দ হতে পারে'),
    count: 3,
  },
]

/* ------------------------------------------------------------------ */
/* FLAT template                                                       */
/* ------------------------------------------------------------------ */

export const flatSections = [
  flatTour,
  {
    blockType: 'masterPlan',
    enabled: true,
    heading: l('Site plan', 'সাইট প্ল্যান'),
    image: img('masterplan'),
    caption: l(
      'Site plan: two towers, lake garden and parking',
      'সাইট প্ল্যান: দুটি টাওয়ার, লেক গার্ডেন ও পার্কিং',
    ),
    hotspots: [
      {
        marker: '1',
        label: l('Tower 1 · lake side', 'টাওয়ার ১ · লেকের পাশে'),
        x: 34,
        y: 30,
        note: l(
          '10 floors, two apartments per floor, lake view from every living room.',
          '১০ তলা, প্রতি তলায় দুটি অ্যাপার্টমেন্ট, প্রতিটি লিভিং রুম থেকে লেক ভিউ।',
        ),
      },
      {
        marker: '2',
        label: l('Lake garden', 'লেক গার্ডেন'),
        x: 52,
        y: 55,
        note: l(
          'Landscaped garden with a walking path and kids’ corner.',
          'হাঁটার পথ ও শিশুদের কর্নারসহ বাগান।',
        ),
      },
      {
        marker: 'P',
        label: l('Basement parking', 'বেসমেন্ট পার্কিং'),
        x: 72,
        y: 70,
        note: l(
          'One covered parking space for every apartment.',
          'প্রতিটি অ্যাপার্টমেন্টের জন্য একটি পার্কিং।',
        ),
      },
    ],
    brochureLabel: l('Download brochure (PDF)', 'ব্রোশিওর ডাউনলোড (পিডিএফ)'),
    brochureText: l(
      'Floor plans, specifications, price list and payment plans.',
      'ফ্লোর প্ল্যান, স্পেসিফিকেশন, মূল্যতালিকা ও পেমেন্ট প্ল্যান।',
    ),
  },
  {
    blockType: 'plotLayouts',
    enabled: true,
    heading: l('Apartment layouts', 'অ্যাপার্টমেন্ট লে-আউট'),
    items: [
      {
        tabLabel: l('1,200 sqft', '১,২০০ বর্গফুট'),
        title: l('3 bed · 3 bath · 2 balconies', '৩ বেড · ৩ বাথ · ২ বারান্দা'),
        image: img('interior'),
        size: l('1,200 sqft', '১,২০০ বর্গফুট'),
        home: l('South facing, open kitchen', 'দক্ষিণমুখী, খোলা রান্নাঘর'),
        far: l('Floors 2–10', '২–১০ তলা'),
        category: catRef('flat-1200'),
      },
      {
        tabLabel: l('1,500 sqft', '১,৫০০ বর্গফুট'),
        title: l('3 bed · 4 bath · family living', '৩ বেড · ৪ বাথ · ফ্যামিলি লিভিং'),
        image: img('interior'),
        size: l('1,500 sqft', '১,৫০০ বর্গফুট'),
        home: l('Corner unit with lake view', 'লেক ভিউসহ কর্নার ইউনিট'),
        far: l('Floors 2–10', '২–১০ তলা'),
        category: catRef('flat-1500'),
      },
    ],
  },
  {
    blockType: 'gallery',
    enabled: true,
    heading: l('Gallery', 'গ্যালারি'),
    images: [
      {
        image: img('towers'),
        caption: l('Towers beside the lake', 'লেকের পাশে টাওয়ার'),
        tag: tagRef('exterior'),
        size: 'large',
      },
      {
        image: img('interior'),
        caption: l('Living room (sample)', 'লিভিং রুম (নমুনা)'),
        tag: tagRef('interior'),
        size: 'normal',
      },
      {
        image: img('tower'),
        caption: l('Evening view', 'সন্ধ্যার দৃশ্য'),
        tag: tagRef('exterior'),
        size: 'normal',
      },
      {
        image: img('aerial'),
        caption: l('Site from above', 'উপর থেকে সাইট'),
        tag: tagRef('aerial'),
        size: 'wide',
      },
    ],
    videoTitle: l('Walk through a sample apartment', 'নমুনা অ্যাপার্টমেন্ট ঘুরে দেখুন'),
    videoText: l(
      'A 2-minute video of the 1,500 sqft sample unit.',
      '১,৫০০ বর্গফুট নমুনা ইউনিটের ২ মিনিটের ভিডিও।',
    ),
    videoUrl: 'https://www.youtube.com/',
    videoPoster: img('interior'),
  },
  {
    blockType: 'constructionProgress',
    enabled: true,
    heading: l('Construction progress', 'নির্মাণ অগ্রগতি'),
    overallPercent: 62,
    statusNote: l('on schedule', 'নির্ধারিত সময়ে'),
    stages: [
      {
        title: l('Structure up to 7th floor', '৭ তলা পর্যন্ত কাঠামো'),
        status: 'inProgress',
        date: '2026-10-01T00:00:00.000Z',
        text: l(
          'Casting of the 7th-floor slab finished; brick work up to the 4th floor.',
          '৭ তলার ছাদ ঢালাই সম্পন্ন; ৪ তলা পর্যন্ত ইটের কাজ।',
        ),
        photo: img('towers'),
      },
      {
        title: l('Basement & foundation', 'বেসমেন্ট ও ফাউন্ডেশন'),
        status: 'done',
        date: '2025-12-01T00:00:00.000Z',
        text: l(
          'Pile foundation and basement parking completed.',
          'পাইল ফাউন্ডেশন ও বেসমেন্ট পার্কিং সম্পন্ন।',
        ),
      },
      {
        title: l('Handover', 'হস্তান্তর'),
        status: 'upcoming',
        date: '2027-12-01T00:00:00.000Z',
        text: l(
          'Keys, registration and the owners’ association meeting.',
          'চাবি, রেজিস্ট্রেশন ও মালিক সমিতির সভা।',
        ),
      },
    ],
  },
  {
    blockType: 'location',
    enabled: true,
    heading: l('Location & neighbourhood', 'অবস্থান ও আশপাশ'),
    address: l('Sector 2, Purbachal New Town, Dhaka', 'সেক্টর ২, পূর্বাচল নতুন শহর, ঢাকা'),
    latitude: 23.8465,
    longitude: 90.4986,
    nearbyPlaces: [
      {
        name: l('300-ft Expressway', '৩০০ ফুট এক্সপ্রেসওয়ে'),
        distance: l('0.9 km', '০.৯ কিমি'),
        note: l('Road · 3 min drive', 'সড়ক · ৩ মিনিট'),
      },
      {
        name: l('Primary school', 'প্রাথমিক বিদ্যালয়'),
        distance: l('1.2 km', '১.২ কিমি'),
        note: l('Education · 4 min drive', 'শিক্ষা · ৪ মিনিট'),
      },
      {
        name: l('Hazrat Shahjalal Airport', 'হযরত শাহজালাল বিমানবন্দর'),
        distance: l('14 km', '১৪ কিমি'),
        note: l('Travel · 25 min drive', 'যাতায়াত · ২৫ মিনিট'),
      },
    ],
  },
  {
    blockType: 'paperwork',
    enabled: true,
    heading: l('The paperwork, out in the open.', 'সব কাগজপত্র, খোলামেলা।'),
    eyebrow: l('Specifications & legal', 'স্পেসিফিকেশন ও আইনি'),
    checklist: demoPdf,
    checklistLabel: l('Buyer’s checklist (PDF)', 'ক্রেতার চেকলিস্ট (পিডিএফ)'),
    items: paperworkItems('flat'),
  },
  {
    blockType: 'paymentPlans',
    enabled: true,
    heading: l('Payment plans', 'পেমেন্ট প্ল্যান'),
    plans: paymentPlans('apartment', 'অ্যাপার্টমেন্ট'),
    note: l(
      'Home loans available from partner banks (placeholder partners).',
      'অংশীদার ব্যাংক থেকে গৃহঋণ পাওয়া যায় (উদাহরণ)।',
    ),
  },
  {
    blockType: 'whyBuy',
    enabled: true,
    heading: l('Why lakeside living', 'কেন লেকের পাশে বসবাস'),
    points: [
      {
        text: l(
          'Every living room faces the lake — light and air all day.',
          'প্রতিটি লিভিং রুম লেকমুখী — সারাদিন আলো-বাতাস।',
        ),
      },
      {
        text: l(
          'Two apartments per floor: privacy without a crowded lobby.',
          'প্রতি তলায় দুটি অ্যাপার্টমেন্ট: ভিড় ছাড়াই গোপনীয়তা।',
        ),
      },
      {
        text: l(
          'Generator, 2 lifts and rooftop garden included in the price.',
          'জেনারেটর, ২টি লিফট ও ছাদবাগান দামের মধ্যেই।',
        ),
      },
    ],
    testimonial: {
      label: l('From our owners', 'আমাদের মালিকদের কথা'),
      quote: l(
        'The building is being built exactly like the brochure, and the updates come every month.',
        'ভবনটি ঠিক ব্রোশিওরের মতোই তৈরি হচ্ছে, আর প্রতি মাসে আপডেট পাই।',
      ),
      name: l('Demo owner', 'ডেমো মালিক'),
      role: l('1,500 sqft, 6th floor', '১,৫০০ বর্গফুট, ৬ তলা'),
    },
    stats,
  },
  {
    blockType: 'holdPlot',
    enabled: true,
    heading: l(
      'Hold an apartment for 72 hours, free.',
      '৭২ ঘণ্টার জন্য অ্যাপার্টমেন্ট ধরে রাখুন, বিনামূল্যে।',
    ),
    text: l(
      'Leave your name and phone. We keep the apartment for you while you visit.',
      'নাম ও ফোন নম্বর দিন। আপনি দেখতে আসা পর্যন্ত অ্যাপার্টমেন্টটি রাখা হবে।',
    ),
    holdHours: 72,
    buttonLabel: l('Hold this apartment', 'অ্যাপার্টমেন্টটি ধরে রাখুন'),
  },
  {
    blockType: 'faq',
    enabled: true,
    heading: l('FAQ', 'সাধারণ প্রশ্ন'),
    items: [
      {
        question: l('When is handover?', 'হস্তান্তর কবে?'),
        answer: l(
          'Handover is planned for December 2027, with a 6-month grace period written in your agreement.',
          'ডিসেম্বর ২০২৭-এ হস্তান্তরের পরিকল্পনা, চুক্তিতে ৬ মাসের অতিরিক্ত সময় উল্লেখ আছে।',
        ),
      },
      {
        question: l('Is a parking space included?', 'পার্কিং কি অন্তর্ভুক্ত?'),
        answer: l(
          'Every apartment comes with one covered parking space in the basement.',
          'প্রতিটি অ্যাপার্টমেন্টের সঙ্গে বেসমেন্টে একটি পার্কিং স্পেস থাকছে।',
        ),
      },
      {
        question: l('Can I change the interior layout?', 'ভেতরের নকশা কি বদলানো যাবে?'),
        answer: l(
          'Small changes are possible until the brick work of your floor starts.',
          'আপনার ফ্লোরের ইটের কাজ শুরুর আগে ছোট পরিবর্তন সম্ভব।',
        ),
      },
      {
        question: l('What are the registration costs?', 'রেজিস্ট্রেশন খরচ কত?'),
        answer: l(
          'Registration fees, stamp duty and taxes are paid by the buyer. We give you a written estimate with your price sheet.',
          'রেজিস্ট্রেশন ফি, স্ট্যাম্প ডিউটি ও কর ক্রেতা দেন। মূল্যতালিকার সঙ্গে লিখিত হিসাব দেওয়া হয়।',
        ),
      },
    ],
  },
  {
    blockType: 'relatedProjects',
    enabled: true,
    heading: l('You may also like', 'আপনার আরও পছন্দ হতে পারে'),
    count: 3,
  },
]

/* ------------------------------------------------------------------ */
/* HOTEL template                                                      */
/* ------------------------------------------------------------------ */

export const hotelSections = [
  hotelTour,
  {
    blockType: 'masterPlan',
    enabled: true,
    heading: l('Resort plan', 'রিসোর্ট প্ল্যান'),
    image: img('masterplan'),
    caption: l(
      'Resort plan: hotel tower, pool deck and beach access',
      'রিসোর্ট প্ল্যান: হোটেল টাওয়ার, পুল ডেক ও সৈকতে যাওয়ার পথ',
    ),
    hotspots: [
      {
        marker: 'H',
        label: l('Hotel tower', 'হোটেল টাওয়ার'),
        x: 40,
        y: 34,
        note: l('12 floors of studios and sea-view suites.', '১২ তলায় স্টুডিও ও সমুদ্রমুখী স্যুট।'),
      },
      {
        marker: 'P',
        label: l('Pool deck', 'পুল ডেক'),
        x: 60,
        y: 58,
        note: l('Infinity pool, café and kids’ pool.', 'ইনফিনিটি পুল, ক্যাফে ও শিশুদের পুল।'),
      },
      {
        marker: 'B',
        label: l('Beach access', 'সৈকতে যাওয়ার পথ'),
        x: 78,
        y: 80,
        note: l(
          'Private path to Inani beach — 3 minutes on foot.',
          'ইনানী সৈকতে ব্যক্তিগত পথ — হেঁটে ৩ মিনিট।',
        ),
      },
    ],
    brochureLabel: l('Download investor brochure (PDF)', 'বিনিয়োগকারী ব্রোশিওর (পিডিএফ)'),
    brochureText: l(
      'Room plans, operator details, income projections and payment plans.',
      'রুমের নকশা, অপারেটরের তথ্য, আয়ের হিসাব ও পেমেন্ট প্ল্যান।',
    ),
  },
  {
    blockType: 'plotLayouts',
    enabled: true,
    heading: l('Room types', 'রুমের ধরন'),
    items: [
      {
        tabLabel: l('Studio', 'স্টুডিও'),
        title: l('Studio room · 450 sqft', 'স্টুডিও রুম · ৪৫০ বর্গফুট'),
        image: img('interior'),
        size: l('450 sqft', '৪৫০ বর্গফুট'),
        home: l('King bed, kitchenette, hill view', 'কিং বেড, ছোট রান্নাঘর, পাহাড়ের দৃশ্য'),
        far: l('Floors 2–8', '২–৮ তলা'),
        category: catRef('hotel-studio'),
      },
      {
        tabLabel: l('Suite', 'স্যুট'),
        title: l('Sea-view suite · 750 sqft', 'সমুদ্রমুখী স্যুট · ৭৫০ বর্গফুট'),
        image: img('interior'),
        size: l('750 sqft', '৭৫০ বর্গফুট'),
        home: l('Bedroom, lounge and sea balcony', 'বেডরুম, লাউঞ্জ ও সমুদ্রমুখী বারান্দা'),
        far: l('Floors 9–12', '৯–১২ তলা'),
        category: catRef('hotel-suite'),
      },
    ],
  },
  {
    blockType: 'gallery',
    enabled: true,
    heading: l('Gallery', 'গ্যালারি'),
    images: [
      {
        image: img('tower'),
        caption: l('Hotel tower at sunset', 'সূর্যাস্তে হোটেল টাওয়ার'),
        tag: tagRef('exterior'),
        size: 'large',
      },
      {
        image: img('interior'),
        caption: l('Suite interior (sample)', 'স্যুটের ভেতর (নমুনা)'),
        tag: tagRef('interior'),
        size: 'normal',
      },
      {
        image: img('villa'),
        caption: l('Pool deck at night', 'রাতের পুল ডেক'),
        tag: tagRef('exterior'),
        size: 'normal',
      },
      {
        image: img('aerial'),
        caption: l('Site from above', 'উপর থেকে সাইট'),
        tag: tagRef('aerial'),
        size: 'wide',
      },
    ],
    videoTitle: l('See the resort', 'রিসোর্টটি দেখুন'),
    videoText: l(
      'A short film of the site, the beach path and a sample suite.',
      'সাইট, সৈকতের পথ ও নমুনা স্যুটের ছোট ভিডিও।',
    ),
    videoUrl: 'https://www.youtube.com/',
    videoPoster: img('tower'),
  },
  {
    blockType: 'constructionProgress',
    enabled: true,
    heading: l('Construction progress', 'নির্মাণ অগ্রগতি'),
    overallPercent: 35,
    statusNote: l('on schedule', 'নির্ধারিত সময়ে'),
    stages: [
      {
        title: l('Structure up to 4th floor', '৪ তলা পর্যন্ত কাঠামো'),
        status: 'inProgress',
        date: '2026-09-01T00:00:00.000Z',
        text: l(
          'Slab casting continues one floor a month.',
          'প্রতি মাসে এক তলা করে ছাদ ঢালাই চলছে।',
        ),
        photo: img('tower'),
      },
      {
        title: l('Foundation', 'ফাউন্ডেশন'),
        status: 'done',
        date: '2026-02-01T00:00:00.000Z',
        text: l('Pile foundation finished and tested.', 'পাইল ফাউন্ডেশন সম্পন্ন ও পরীক্ষিত।'),
      },
      {
        title: l('Opening', 'উদ্বোধন'),
        status: 'upcoming',
        date: '2028-06-01T00:00:00.000Z',
        text: l('Soft opening with the hotel operator.', 'হোটেল অপারেটরের সঙ্গে প্রাথমিক উদ্বোধন।'),
      },
    ],
  },
  {
    blockType: 'location',
    enabled: true,
    heading: l('Location & neighbourhood', 'অবস্থান ও আশপাশ'),
    address: l('Inani, Marine Drive, Cox’s Bazar', 'ইনানী, মেরিন ড্রাইভ, কক্সবাজার'),
    latitude: 21.2295,
    longitude: 92.0461,
    nearbyPlaces: [
      {
        name: l('Inani beach', 'ইনানী সৈকত'),
        distance: l('250 m', '২৫০ মি'),
        note: l('Beach · 3 min walk', 'সৈকত · হেঁটে ৩ মিনিট'),
      },
      {
        name: l('Marine Drive', 'মেরিন ড্রাইভ'),
        distance: l('100 m', '১০০ মি'),
        note: l('Road', 'সড়ক'),
      },
      {
        name: l('Cox’s Bazar Airport', 'কক্সবাজার বিমানবন্দর'),
        distance: l('26 km', '২৬ কিমি'),
        note: l('Travel · 40 min drive', 'যাতায়াত · ৪০ মিনিট'),
      },
    ],
  },
  {
    blockType: 'paperwork',
    enabled: true,
    heading: l('The paperwork, out in the open.', 'সব কাগজপত্র, খোলামেলা।'),
    eyebrow: l('Specifications & legal', 'স্পেসিফিকেশন ও আইনি'),
    checklist: demoPdf,
    checklistLabel: l('Investor checklist (PDF)', 'বিনিয়োগকারীর চেকলিস্ট (পিডিএফ)'),
    items: paperworkItems('hotel'),
  },
  {
    blockType: 'paymentPlans',
    enabled: true,
    heading: l('Payment plans', 'পেমেন্ট প্ল্যান'),
    plans: paymentPlans('room', 'রুম'),
    note: l(
      'Rooms are run by a hotel operator; owners receive a share of the room income every quarter.',
      'রুম পরিচালনা করে একটি হোটেল অপারেটর; মালিকরা প্রতি তিন মাসে আয়ের অংশ পান।',
    ),
  },
  {
    blockType: 'whyBuy',
    enabled: true,
    heading: l('Why own a hotel room', 'কেন হোটেল রুমের মালিক হবেন'),
    points: [
      {
        text: l(
          'Income from the room every quarter, managed by a hotel operator.',
          'প্রতি তিন মাসে রুম থেকে আয়, হোটেল অপারেটর পরিচালিত।',
        ),
      },
      {
        text: l(
          'Stay in your own room up to 14 nights a year at no cost.',
          'বছরে ১৪ রাত পর্যন্ত বিনামূল্যে নিজের রুমে থাকুন।',
        ),
      },
      {
        text: l(
          'Marine Drive address, 3 minutes from the beach.',
          'মেরিন ড্রাইভের ঠিকানা, সৈকত থেকে ৩ মিনিট।',
        ),
      },
    ],
    testimonial: {
      label: l('From our investors', 'আমাদের বিনিয়োগকারীদের কথা'),
      quote: l(
        'A clear contract and a real operator — that made the decision easy.',
        'স্পষ্ট চুক্তি আর প্রকৃত অপারেটর — তাই সিদ্ধান্ত নেওয়া সহজ হয়েছে।',
      ),
      name: l('Demo investor', 'ডেমো বিনিয়োগকারী'),
      role: l('Sea-view suite', 'সমুদ্রমুখী স্যুট'),
    },
    stats,
  },
  {
    blockType: 'holdPlot',
    enabled: true,
    heading: l('Hold a room for 72 hours, free.', '৭২ ঘণ্টার জন্য রুম ধরে রাখুন, বিনামূল্যে।'),
    text: l(
      'Leave your name and phone. We keep the room for you while you decide.',
      'নাম ও ফোন নম্বর দিন। আপনি সিদ্ধান্ত নেওয়া পর্যন্ত রুমটি রাখা হবে।',
    ),
    holdHours: 72,
    buttonLabel: l('Hold this room', 'রুমটি ধরে রাখুন'),
  },
  {
    blockType: 'faq',
    enabled: true,
    heading: l('FAQ', 'সাধারণ প্রশ্ন'),
    items: [
      {
        question: l('How does the room income work?', 'রুম থেকে আয় কীভাবে হয়?'),
        answer: l(
          'Rooms are run by a hotel operator. Owners receive a share of the room income every quarter.',
          'একটি হোটেল অপারেটর রুম পরিচালনা করে; মালিকরা প্রতি তিন মাসে আয়ের অংশ পান।',
        ),
      },
      {
        question: l('Can I stay in my own room?', 'নিজের রুমে কি থাকা যাবে?'),
        answer: l('Yes, up to 14 nights a year at no cost.', 'হ্যাঁ, বছরে ১৪ রাত পর্যন্ত বিনামূল্যে।'),
      },
      {
        question: l('Can I sell my room later?', 'পরে কি রুম বিক্রি করা যাবে?'),
        answer: l(
          'Yes. The room is registered in your name and can be sold or passed on.',
          'হ্যাঁ। রুম আপনার নামে রেজিস্ট্রি করা, বিক্রি বা হস্তান্তর করা যায়।',
        ),
      },
    ],
  },
  {
    blockType: 'relatedProjects',
    enabled: true,
    heading: l('You may also like', 'আপনার আরও পছন্দ হতে পারে'),
    count: 3,
  },
]

export const demoTypes = [
  { slug: 'land', title: l('Land', 'জমি'), baseType: 'land', sections: landSections },
  { slug: 'flat', title: l('Flat', 'ফ্ল্যাট'), baseType: 'flat', sections: flatSections },
  { slug: 'hotel', title: l('Hotel', 'হোটেল'), baseType: 'hotel', sections: hotelSections },
] as const

/* ------------------------------------------------------------------ */
/* Properties                                                          */
/* ------------------------------------------------------------------ */

export const greenValleyDetails = {
  title: l('GCL Green Valley', 'জিসিএল গ্রিন ভ্যালি'),
  cardLabel: l('Green Valley · Residential plots', 'গ্রিন ভ্যালি · আবাসিক প্লট'),
  location: l(
    'Kanchan, Purbachal · 7 min from the 300-ft expressway',
    'কাঞ্চন, পূর্বাচল · ৩০০ ফুট এক্সপ্রেসওয়ে থেকে ৭ মিনিট',
  ),
  startingPrice: l('৳40 Lakh / katha', '৳৪০ লাখ / কাঠা'),
  plotSizes: l('3 · 5 · 10 katha', '৩ · ৫ · ১০ কাঠা'),
  plotHandover: l('June 2027', 'জুন ২০২৭'),
  heroBadges: [
    { text: l('Hot deal · plots selling fast', 'হট ডিল · দ্রুত বিক্রি হচ্ছে') },
    { text: l('RAJUK-approved layout', 'রাজউক অনুমোদিত লে-আউট') },
    { text: l('Plot · Township', 'প্লট · টাউনশিপ') },
  ],
  secondSection: {
    title: l(
      'Land you can build a family home on — with the roads, drains and paperwork already done.',
      'পরিবারের জন্য বাড়ি বানানোর জমি — রাস্তা, ড্রেন আর কাগজপত্র সব প্রস্তুত।',
    ),
    text: l(
      'Green Valley is a 42-bigha gated township in Purbachal, planned around a 3-acre lake park. Plots come with a RAJUK-approved layout, underground electricity and water, 40-ft and 25-ft paved roads and a single, clean title. You can start construction the day your plot is registered.',
      'গ্রিন ভ্যালি পূর্বাচলে ৪২ বিঘার একটি গেটেড টাউনশিপ, ৩ একরের লেক পার্ককে ঘিরে পরিকল্পিত। রাজউক অনুমোদিত লে-আউট, ভূগর্ভস্থ বিদ্যুৎ ও পানি, ৪০ ও ২৫ ফুট পাকা রাস্তা আর পরিষ্কার মালিকানা। প্লট রেজিস্ট্রির দিন থেকেই নির্মাণ শুরু করতে পারবেন।',
    ),
    facts: [
      { label: l('Land area', 'জমির পরিমাণ'), value: l('42 bigha', '৪২ বিঘা') },
      { label: l('Total plots', 'মোট প্লট'), value: l('186 in 6 blocks', '৬ ব্লকে ১৮৬টি') },
      { label: l('Main road', 'প্রধান সড়ক'), value: l('40 ft avenue', '৪০ ফুট অ্যাভিনিউ') },
      { label: l('Open space', 'খোলা জায়গা'), value: l('38%', '৩৮%') },
      { label: l('Utilities', 'ইউটিলিটি'), value: l('Underground', 'ভূগর্ভস্থ') },
      { label: l('Approval', 'অনুমোদন'), value: l('RAJUK [No. ___]', 'রাজউক [নং ___]') },
    ],
    amenities: [
      l('Lake park & jogging track', 'লেক পার্ক ও জগিং ট্র্যাক'),
      l('Gated entry, 24/7 guards', 'গেটেড প্রবেশ, ২৪/৭ নিরাপত্তা'),
      l('CCTV on every road', 'প্রতিটি রাস্তায় সিসিটিভি'),
      l('Mosque', 'মসজিদ'),
      l('School plot', 'স্কুল প্লট'),
      l('Community centre', 'কমিউনিটি সেন্টার'),
      l('Shops & clinic strip', 'দোকান ও ক্লিনিক'),
      l('Kids’ playground', 'শিশুদের খেলার মাঠ'),
      l('Street lighting', 'রাস্তার বাতি'),
      l('Storm drainage', 'বৃষ্টির পানি নিষ্কাশন'),
    ].map((text) => ({ text })),
  },
}

/** Green Valley's own Gallery (replaces the Land template gallery for this property only). */
export const greenValleyGallery = {
  blockType: 'gallery',
  enabled: true,
  heading: l('Green Valley gallery', 'গ্রিন ভ্যালি গ্যালারি'),
  images: [
    {
      image: img('aerial'),
      caption: l('Green Valley from above', 'উপর থেকে গ্রিন ভ্যালি'),
      tag: tagRef('aerial'),
      size: 'large',
    },
    {
      image: img('masterplan'),
      caption: l('Master plan rendering', 'মাস্টার প্ল্যানের রেন্ডারিং'),
      tag: tagRef('aerial'),
      size: 'normal',
    },
    {
      image: img('aerial'),
      caption: l('Road paving, Oct 2026', 'রাস্তা পাকা, অক্টোবর ২০২৬'),
      tag: tagRef('construction'),
      size: 'normal',
    },
    {
      image: img('towers'),
      caption: l('Lake park concept', 'লেক পার্কের ধারণাচিত্র'),
      tag: tagRef('exterior'),
      size: 'normal',
    },
    {
      image: img('villa'),
      caption: l('Sample villa on a 10 katha plot', '১০ কাঠা প্লটে নমুনা ভিলা'),
      tag: tagRef('exterior'),
      size: 'normal',
    },
    {
      image: img('interior'),
      caption: l('Sample villa interior', 'নমুনা ভিলার ভেতর'),
      tag: tagRef('interior'),
      size: 'wide',
    },
    {
      image: img('aerial'),
      caption: l('Demarcated plots ready for handover', 'হস্তান্তরের জন্য প্রস্তুত প্লট'),
      tag: tagRef('handover'),
      size: 'normal',
    },
  ],
  videoTitle: l('Fly over Green Valley', 'গ্রিন ভ্যালির উপর দিয়ে উড়ে দেখুন'),
  videoText: l(
    'A 3-minute drone film shot in October 2026, plus a 360° walk of the lake park.',
    'অক্টোবর ২০২৬-এ ধারণ করা ৩ মিনিটের ড্রোন ভিডিও ও লেক পার্কের ৩৬০° ভ্রমণ।',
  ),
  videoUrl: 'https://www.youtube.com/',
  tourUrl: 'https://www.google.com/maps',
  videoPoster: img('aerial'),
}

export const rivieraDetails = {
  title: l('GCL Riviera', 'জিসিএল রিভিয়েরা'),
  cardLabel: l('Riviera · Apartments', 'রিভিয়েরা · অ্যাপার্টমেন্ট'),
  projectStatus: 'construction',
  location: l('Purbachal · lakeside apartments', 'পূর্বাচল · লেকের পাশে অ্যাপার্টমেন্ট'),
  startingPrice: l('৳96 Lakh', '৳৯৬ লাখ'),
  plotSizes: l('1,200 · 1,500 sqft', '১,২০০ · ১,৫০০ বর্গফুট'),
  plotHandover: l('December 2027', 'ডিসেম্বর ২০২৭'),
  heroBadges: [
    { text: l('62% built', '৬২% নির্মিত') },
    { text: l('RAJUK-approved building', 'রাজউক অনুমোদিত ভবন') },
    { text: l('Apartments', 'অ্যাপার্টমেন্ট') },
  ],
  secondSection: {
    title: l('Lakeside apartments with room to breathe.', 'লেকের পাশে খোলামেলা অ্যাপার্টমেন্ট।'),
    text: l(
      'A 10-storey building with two apartments per floor, a rooftop garden and a lake-facing community hall. Every living room looks over the water.',
      'প্রতি তলায় দুটি অ্যাপার্টমেন্টসহ ১০ তলা ভবন, ছাদবাগান ও লেকমুখী কমিউনিটি হল। প্রতিটি লিভিং রুম থেকে লেক দেখা যায়।',
    ),
    facts: [
      { label: l('Floors', 'তলা'), value: l('10 + basement', '১০ + বেসমেন্ট') },
      {
        label: l('Apartments', 'অ্যাপার্টমেন্ট'),
        value: l('20 (2 per floor)', '২০টি (প্রতি তলায় ২টি)'),
      },
      { label: l('Lifts', 'লিফট'), value: l('2', '২') },
      { label: l('Parking', 'পার্কিং'), value: l('1 per apartment', 'প্রতি অ্যাপার্টমেন্টে ১টি') },
    ],
    amenities: [
      l('Rooftop garden', 'ছাদবাগান'),
      l('Gym', 'জিম'),
      l('Generator backup', 'জেনারেটর ব্যাকআপ'),
      l('2 lifts', '২টি লিফট'),
      l('Community hall', 'কমিউনিটি হল'),
      l('CCTV & reception', 'সিসিটিভি ও রিসেপশন'),
    ].map((text) => ({ text })),
  },
}

export const baySuitesDetails = {
  title: l('GCL Bay Suites', 'জিসিএল বে স্যুটস'),
  cardLabel: l('Bay Suites · Hotel shares', 'বে স্যুটস · হোটেল শেয়ার'),
  location: l('Inani, Marine Drive · Cox’s Bazar', 'ইনানী, মেরিন ড্রাইভ · কক্সবাজার'),
  startingPrice: l('৳45 Lakh', '৳৪৫ লাখ'),
  plotSizes: l('450 · 750 sqft', '৪৫০ · ৭৫০ বর্গফুট'),
  plotHandover: l('June 2028', 'জুন ২০২৮'),
  heroBadges: [
    { text: l('Launching price', 'উদ্বোধনী মূল্য') },
    { text: l('Hotel operator signed', 'হোটেল অপারেটর চুক্তিবদ্ধ') },
    { text: l('Hotel rooms', 'হোটেল রুম') },
  ],
  secondSection: {
    title: l(
      'Own a room by the sea, earn while you are away.',
      'সমুদ্রের পাশে রুমের মালিক হোন, দূরে থেকেও আয় করুন।',
    ),
    text: l(
      'A 12-storey hotel on Marine Drive with studios and sea-view suites. A professional operator runs the hotel and shares the room income with owners every quarter.',
      'মেরিন ড্রাইভে ১২ তলা হোটেল, স্টুডিও ও সমুদ্রমুখী স্যুটসহ। একটি পেশাদার অপারেটর হোটেল চালায় এবং প্রতি তিন মাসে মালিকদের সঙ্গে আয় ভাগ করে।',
    ),
    facts: [
      { label: l('Floors', 'তলা'), value: l('12', '১২') },
      { label: l('Rooms', 'রুম'), value: l('24 in this phase', 'এই ধাপে ২৪টি') },
      { label: l('To the beach', 'সৈকত পর্যন্ত'), value: l('3 min walk', 'হেঁটে ৩ মিনিট') },
      { label: l('Owner stays', 'মালিকের থাকা'), value: l('14 nights / year', 'বছরে ১৪ রাত') },
    ],
    amenities: [
      l('Infinity pool', 'ইনফিনিটি পুল'),
      l('Beach access', 'সৈকতে যাওয়ার পথ'),
      l('Rooftop restaurant', 'ছাদের রেস্টুরেন্ট'),
      l('Spa', 'স্পা'),
      l('Kids’ club', 'কিডস ক্লাব'),
    ].map((text) => ({ text })),
  },
}
