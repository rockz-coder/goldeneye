/**
 * Goldeneye: demo content for `npm run seed` (English + Bangla).
 * `l(en, bn)` marks a translated text; the seed writes English first, then Bangla.
 */

export type L = { __l: true; en: string; bn: string }
export const l = (en: string, bn: string): L => ({ __l: true, en, bn })

/** Images (taken from the Payload template's own seed images). */
export const demoImages = {
  hero: { file: 'image-hero1.webp', alt: 'Demo · aerial view of a township' },
  one: { file: 'image-post1.webp', alt: 'Demo · photo 1' },
  two: { file: 'image-post2.webp', alt: 'Demo · photo 2' },
  three: { file: 'image-post3.webp', alt: 'Demo · photo 3' },
} as const
export type ImageKey = keyof typeof demoImages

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
    status: 'available',
  },
] as const
export type CategoryKey = (typeof demoCategories)[number]['key']

/* ------------------------------------------------------------------ */
/* Template sections                                                   */
/* ------------------------------------------------------------------ */

type Img = { __img: ImageKey }
export const img = (key: ImageKey): Img => ({ __img: key })

const paperworkItems = [
  {
    title: l('RAJUK layout approval', 'রাজউক লে-আউট অনুমোদন'),
    description: l('Ref [____]', 'রেফ [____]'),
    status: 'verified',
  },
  { title: l('CS · SA · RS · BS khatian', 'সিএস · এসএ · আরএস · বিএস খতিয়ান'), status: 'verified' },
  {
    title: l('25-year title chain', '২৫ বছরের মালিকানা ধারাবাহিকতা'),
    description: l('Verified by [Law firm]', '[আইন প্রতিষ্ঠান] কর্তৃক যাচাইকৃত'),
    status: 'verified',
  },
  { title: l('Mutation & DCR', 'নামজারি ও ডিসিআর'), status: 'verified' },
  {
    title: l('Soil test report', 'মাটি পরীক্ষার রিপোর্ট'),
    description: l('All blocks', 'সব ব্লক'),
    status: 'verified',
  },
  {
    title: l('Non-encumbrance certificate', 'দায়মুক্তি সনদ'),
    description: l('No liens or loans', 'কোনো দায় বা ঋণ নেই'),
    status: 'verified',
  },
]

const paymentPlans = (unit: 'plot' | 'apartment') => [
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
      '১০% বুকিং, ২০% ডাউন পেমেন্ট, বাকিটা ২৪টি সুদমুক্ত কিস্তিতে।',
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

const faq = (kind: 'land' | 'flat' | 'hotel') =>
  kind === 'land'
    ? [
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
            'The 10% corner premium is fixed for all buyers. You can choose a non-corner plot in the same block instead.',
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
            'Government fees, stamp duty and taxes are paid by the buyer at registration. We give you a written estimate with your price sheet.',
            'সরকারি ফি, স্ট্যাম্প ডিউটি ও কর ক্রেতা রেজিস্ট্রেশনের সময় দেন। মূল্যতালিকার সঙ্গে লিখিত হিসাব দেওয়া হয়।',
          ),
        },
      ]
    : kind === 'flat'
      ? [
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
        ]
      : [
          {
            question: l('How does the room income work?', 'রুম থেকে আয় কীভাবে হয়?'),
            answer: l(
              'Rooms are run by a hotel operator. Owners receive a share of the room income every quarter.',
              'একটি হোটেল অপারেটর রুম পরিচালনা করে; মালিকরা প্রতি তিন মাসে আয়ের অংশ পান।',
            ),
          },
          {
            question: l('Can I stay in my own room?', 'নিজের রুমে কি থাকা যাবে?'),
            answer: l(
              'Yes, up to 14 nights a year at no cost.',
              'হ্যাঁ, বছরে ১৪ রাত পর্যন্ত বিনামূল্যে।',
            ),
          },
        ]

/** Land template: every section, with full content. */
export const landSections = [
  {
    blockType: 'masterPlan',
    enabled: true,
    heading: l('Master plan', 'মাস্টার প্ল্যান'),
    image: img('two'),
    caption: l(
      'Township plan with blocks around a central lake',
      'কেন্দ্রীয় লেকের চারপাশে ব্লকসহ টাউনশিপ নকশা',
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
        note: l('5 & 10 katha plots on the 40-ft avenue.', '৪০ ফুট অ্যাভিনিউতে ৫ ও ১০ কাঠার প্লট।'),
      },
      {
        marker: 'B',
        label: l('Block B · family block', 'ব্লক বি · পারিবারিক ব্লক'),
        x: 70,
        y: 76,
        note: l('Beside the school plot and mosque.', 'স্কুল প্লট ও মসজিদের পাশে।'),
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
  },
  {
    blockType: 'plotLayouts',
    enabled: true,
    heading: l('Plot layouts', 'প্লট লে-আউট'),
    items: [
      {
        tabLabel: l('3 katha', '৩ কাঠা'),
        title: l('3 katha plot · 36 × 60 ft', '৩ কাঠা প্লট · ৩৬ × ৬০ ফুট'),
        size: l('2,160 sqft', '২,১৬০ বর্গফুট'),
        notes: l(
          '4–5 storey family home. FAR 2.75 · 60% coverage. Faces a 25 ft road.',
          '৪–৫ তলা পারিবারিক বাড়ি। এফএআর ২.৭৫ · ৬০% কভারেজ। ২৫ ফুট রাস্তার পাশে।',
        ),
      },
      {
        tabLabel: l('5 katha', '৫ কাঠা'),
        title: l('5 katha plot · 50 × 72 ft', '৫ কাঠা প্লট · ৫০ × ৭২ ফুট'),
        size: l('3,600 sqft', '৩,৬০০ বর্গফুট'),
        notes: l(
          '6-storey or duplex villa. FAR 3.0 · 60% coverage. Faces the 40 ft avenue.',
          '৬ তলা বা ডুপ্লেক্স ভিলা। এফএআর ৩.০ · ৬০% কভারেজ। ৪০ ফুট অ্যাভিনিউর পাশে।',
        ),
      },
      {
        tabLabel: l('10 katha', '১০ কাঠা'),
        title: l('10 katha plot · 80 × 90 ft', '১০ কাঠা প্লট · ৮০ × ৯০ ফুট'),
        size: l('7,200 sqft', '৭,২০০ বর্গফুট'),
        notes: l(
          'Villa with garden or 8-storey building. FAR 3.25 · 55% coverage.',
          'বাগানসহ ভিলা বা ৮ তলা ভবন। এফএআর ৩.২৫ · ৫৫% কভারেজ।',
        ),
      },
    ],
  },
  {
    blockType: 'gallery',
    enabled: true,
    heading: l('Gallery', 'গ্যালারি'),
    images: [
      {
        image: img('hero'),
        caption: l('Aerial view (template photo)', 'আকাশ থেকে দৃশ্য (টেমপ্লেট ছবি)'),
        category: 'aerial',
      },
      {
        image: img('one'),
        caption: l('Paved avenue (template photo)', 'পাকা অ্যাভিনিউ (টেমপ্লেট ছবি)'),
        category: 'exterior',
      },
    ],
    videoTitle: l('Fly over the township', 'টাউনশিপের উপর দিয়ে উড়ে দেখুন'),
    videoText: l(
      'A 3-minute drone film plus a 360° walk of the lake park.',
      '৩ মিনিটের ড্রোন ভিডিও ও লেক পার্কের ৩৬০° ভ্রমণ।',
    ),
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
        date: '2026-10-01T00:00:00.000Z',
        text: l(
          'All 40-ft roads paved; street lights energised in Blocks A–C.',
          'সব ৪০ ফুট রাস্তা পাকা; ব্লক এ–সি-তে রাস্তার বাতি চালু।',
        ),
      },
      {
        title: l('Underground utilities laid', 'ভূগর্ভস্থ ইউটিলিটি স্থাপন'),
        status: 'done',
        date: '2026-06-01T00:00:00.000Z',
        text: l(
          'Electricity and water lines installed before paving — no road cutting later.',
          'রাস্তা পাকার আগেই বিদ্যুৎ ও পানির লাইন — পরে রাস্তা কাটতে হবে না।',
        ),
      },
      {
        title: l('Land filling & compaction', 'মাটি ভরাট ও কম্প্যাকশন'),
        status: 'done',
        date: '2025-08-01T00:00:00.000Z',
        text: l(
          'Filled to 2 ft above the highest recorded flood level.',
          'সর্বোচ্চ বন্যার স্তরের ২ ফুট উপরে ভরাট।',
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
    updates: [
      {
        date: '2026-10-22T00:00:00.000Z',
        text: l('Lake park planting is 60% done.', 'লেক পার্কে গাছ লাগানো ৬০% সম্পন্ন।'),
        photos: [img('one')],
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
    directionsUrl: 'https://maps.google.com/?q=23.8414,90.5146',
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
    items: paperworkItems,
  },
  {
    blockType: 'paymentPlans',
    enabled: true,
    heading: l('Payment plans', 'পেমেন্ট প্ল্যান'),
    plans: paymentPlans('plot'),
    note: l(
      'Land loans available from partner banks (placeholder).',
      'অংশীদার ব্যাংক থেকে জমি ঋণ পাওয়া যায় (উদাহরণ)।',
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
          'Planned metro rail and diplomatic zone nearby (plans may change).',
          'কাছেই পরিকল্পিত মেট্রোরেল ও কূটনৈতিক এলাকা (পরিকল্পনা বদলাতে পারে)।',
        ),
      },
      {
        text: l(
          'Ready infrastructure: you can build immediately.',
          'প্রস্তুত অবকাঠামো: এখনই নির্মাণ শুরু করা যায়।',
        ),
      },
    ],
    testimonial: {
      label: l('From our owners', 'আমাদের মালিকদের কথা'),
      quote: l(
        'Clean title, clear boundaries and roads already built.',
        'পরিষ্কার মালিকানা, স্পষ্ট সীমানা আর তৈরি রাস্তা।',
      ),
      name: l('Demo owner', 'ডেমো মালিক'),
      role: l('5 katha, Block A', '৫ কাঠা, ব্লক এ'),
    },
    stats: [
      { value: '17', label: l('years', 'বছর') },
      { value: '12', label: l('handed over', 'হস্তান্তরিত') },
      { value: '2,500+', label: l('families', 'পরিবার') },
    ],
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
  { blockType: 'faq', enabled: true, heading: l('FAQ', 'সাধারণ প্রশ্ন'), items: faq('land') },
  {
    blockType: 'relatedProjects',
    enabled: true,
    heading: l('You may also like', 'আপনার আরও পছন্দ হতে পারে'),
    count: 3,
  },
]

/** Flat template: same blocks with apartment wording; master plan switched off. */
export const flatSections = landSections.map((block) => {
  switch (block.blockType) {
    case 'masterPlan':
      return { ...block, enabled: false }
    case 'plotLayouts':
      return {
        blockType: 'plotLayouts',
        enabled: true,
        heading: l('Apartment layouts', 'অ্যাপার্টমেন্ট লে-আউট'),
        items: [
          {
            tabLabel: l('1200 sqft', '১২০০ বর্গফুট'),
            title: l('3 bed · 3 bath', '৩ বেড · ৩ বাথ'),
            size: l('1,200 sqft', '১,২০০ বর্গফুট'),
            notes: l('South facing, 2 balconies.', 'দক্ষিণমুখী, ২টি বারান্দা।'),
          },
          {
            tabLabel: l('1500 sqft', '১৫০০ বর্গফুট'),
            title: l('3 bed · 4 bath · family living', '৩ বেড · ৪ বাথ · ফ্যামিলি লিভিং'),
            size: l('1,500 sqft', '১,৫০০ বর্গফুট'),
            notes: l('Corner unit with lake view.', 'লেক ভিউসহ কর্নার ইউনিট।'),
          },
        ],
      }
    case 'paymentPlans':
      return {
        ...block,
        plans: paymentPlans('apartment'),
        note: l(
          'Home loans available from partner banks (placeholder).',
          'অংশীদার ব্যাংক থেকে গৃহঋণ পাওয়া যায় (উদাহরণ)।',
        ),
      }
    case 'whyBuy':
      return { ...block, heading: l('Why this address', 'কেন এই ঠিকানা') }
    case 'holdPlot':
      return {
        ...block,
        heading: l(
          'Hold an apartment for 72 hours, free.',
          '৭২ ঘণ্টার জন্য অ্যাপার্টমেন্ট ধরে রাখুন, বিনামূল্যে।',
        ),
        buttonLabel: l('Hold this apartment', 'অ্যাপার্টমেন্টটি ধরে রাখুন'),
      }
    case 'faq':
      return { ...block, items: faq('flat') }
    default:
      return block
  }
})

/** Hotel template: a shorter page. */
export const hotelSections = [
  landSections.find((b) => b.blockType === 'gallery')!,
  landSections.find((b) => b.blockType === 'location')!,
  {
    ...landSections.find((b) => b.blockType === 'whyBuy')!,
    heading: l('Why own a hotel room', 'কেন হোটেল রুমের মালিক হবেন'),
  },
  {
    blockType: 'paymentPlans',
    enabled: true,
    heading: l('Payment plans', 'পেমেন্ট প্ল্যান'),
    plans: paymentPlans('apartment').slice(0, 2),
  },
  { blockType: 'faq', enabled: true, heading: l('FAQ', 'সাধারণ প্রশ্ন'), items: faq('hotel') },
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
  title: l('Goldeneye Green Valley', 'গোল্ডেনআই গ্রিন ভ্যালি'),
  location: l(
    'Kanchan, Purbachal · 7 min from the 300-ft expressway',
    'কাঞ্চন, পূর্বাচল · ৩০০ ফুট এক্সপ্রেসওয়ে থেকে ৭ মিনিট',
  ),
  startingPrice: l('৳40 Lakh / katha', '৳৪০ লাখ / কাঠা'),
  plotSizes: l('3 · 5 · 10 katha', '৩ · ৫ · ১০ কাঠা'),
  plotHandover: l('June 2027', 'জুন ২০২৭'),
  heroBadges: [
    { text: l('Plot booking open', 'প্লট বুকিং চলছে') },
    { text: l('RAJUK-approved layout', 'রাজউক অনুমোদিত লে-আউট') },
    { text: l('Plot · Township', 'প্লট · টাউনশিপ') },
  ],
  secondSection: {
    title: l(
      'Land you can build a family home on — with the roads, drains and paperwork already done.',
      'পরিবারের জন্য বাড়ি বানানোর জমি — রাস্তা, ড্রেন আর কাগজপত্র সব প্রস্তুত।',
    ),
    text: l(
      'Green Valley is a 42-bigha gated township in Purbachal, planned around a 3-acre lake park. Plots come with a RAJUK-approved layout, underground electricity and water, paved roads and a single, clean title.',
      'গ্রিন ভ্যালি পূর্বাচলে ৪২ বিঘার একটি গেটেড টাউনশিপ, ৩ একরের লেক পার্ককে ঘিরে পরিকল্পিত। রাজউক অনুমোদিত লে-আউট, ভূগর্ভস্থ বিদ্যুৎ ও পানি, পাকা রাস্তা আর পরিষ্কার মালিকানা।',
    ),
    facts: [
      { label: l('Land area', 'জমির পরিমাণ'), value: l('42 bigha', '৪২ বিঘা') },
      { label: l('Main road', 'প্রধান সড়ক'), value: l('40 ft avenue', '৪০ ফুট অ্যাভিনিউ') },
      { label: l('Open space', 'খোলা জায়গা'), value: l('38%', '৩৮%') },
      { label: l('Utilities', 'ইউটিলিটি'), value: l('Underground', 'ভূগর্ভস্থ') },
    ],
    amenities: [
      l('Lake park & jogging track', 'লেক পার্ক ও জগিং ট্র্যাক'),
      l('Gated entry, 24/7 guards', 'গেটেড প্রবেশ, ২৪/৭ নিরাপত্তা'),
      l('CCTV on every road', 'প্রতিটি রাস্তায় সিসিটিভি'),
      l('Mosque', 'মসজিদ'),
      l('School plot', 'স্কুল প্লট'),
      l('Community centre', 'কমিউনিটি সেন্টার'),
      l('Street lighting', 'রাস্তার বাতি'),
      l('Storm drainage', 'বৃষ্টির পানি নিষ্কাশন'),
    ].map((text) => ({ text })),
  },
}

/** Green Valley's own Gallery (replaces the template gallery for this property only). */
export const greenValleyGallery = {
  blockType: 'gallery',
  enabled: true,
  heading: l('Green Valley gallery', 'গ্রিন ভ্যালি গ্যালারি'),
  images: [
    {
      image: img('hero'),
      caption: l('Green Valley from above', 'উপর থেকে গ্রিন ভ্যালি'),
      category: 'aerial',
    },
    { image: img('two'), caption: l('Block A plots', 'ব্লক এ-র প্লট'), category: 'exterior' },
    {
      image: img('three'),
      caption: l('Lake park works', 'লেক পার্কের কাজ'),
      category: 'construction',
    },
  ],
  videoTitle: l('Fly over Green Valley', 'গ্রিন ভ্যালির উপর দিয়ে উড়ে দেখুন'),
}

export const rivieraDetails = {
  title: l('Goldeneye Riviera', 'গোল্ডেনআই রিভিয়েরা'),
  location: l('Purbachal · lakeside apartments', 'পূর্বাচল · লেকের পাশে অ্যাপার্টমেন্ট'),
  startingPrice: l('৳96 Lakh', '৳৯৬ লাখ'),
  plotSizes: l('1,200 · 1,500 sqft', '১,২০০ · ১,৫০০ বর্গফুট'),
  plotHandover: l('December 2027', 'ডিসেম্বর ২০২৭'),
  heroBadges: [{ text: l('62% built', '৬২% নির্মিত') }],
  secondSection: {
    title: l('Lakeside apartments with room to breathe.', 'লেকের পাশে খোলামেলা অ্যাপার্টমেন্ট।'),
    text: l(
      'A 10-storey building with two apartments per floor, a rooftop garden and a lake-facing community hall.',
      'প্রতি তলায় দুটি অ্যাপার্টমেন্টসহ ১০ তলা ভবন, ছাদবাগান ও লেকমুখী কমিউনিটি হল।',
    ),
    amenities: [
      l('Rooftop garden', 'ছাদবাগান'),
      l('Gym', 'জিম'),
      l('Generator backup', 'জেনারেটর ব্যাকআপ'),
      l('2 lifts', '২টি লিফট'),
    ].map((text) => ({ text })),
  },
}
