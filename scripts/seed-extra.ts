/**
 * Goldeneye: generator for MORE demo properties (GCL Property), so the Properties page,
 * home slider and filters have plenty to show.
 *   npm run seed                      → the 3 detailed demo properties + 9 generated ones
 *   npm run seed -- --properties=20   → 3 + 20 generated (0–60)
 * Every generated property is marked "Demo content" and uses the demo templates and categories.
 */
import { type CategoryKey, demoCategories, img, l } from './seed-data'

type BaseType = 'land' | 'flat' | 'hotel'
type ImageKey = Parameters<typeof img>[0]

const BN_DIGITS = '০১২৩৪৫৬৭৮৯'
const bn = (text: string | number) => String(text).replace(/\d/g, (d) => BN_DIGITS[Number(d)])

/** Names, areas and types of the generated properties (used in this order, then repeated). */
const POOL: { en: string; bn: string; type: BaseType; area: [string, string] }[] = [
  {
    en: 'Heights',
    bn: 'হাইটস',
    type: 'flat',
    area: ['Bashundhara R/A, Dhaka', 'বসুন্ধরা আ/এ, ঢাকা'],
  },
  { en: 'Orchid', bn: 'অর্কিড', type: 'flat', area: ['Sector 4, Uttara', 'সেক্টর ৪, উত্তরা'] },
  {
    en: 'Sunrise Plots',
    bn: 'সানরাইজ প্লটস',
    type: 'land',
    area: ['Keraniganj, Dhaka', 'কেরানীগঞ্জ, ঢাকা'],
  },
  {
    en: 'Sea Pearl Suites',
    bn: 'সি পার্ল স্যুটস',
    type: 'hotel',
    area: ['Kolatoli, Cox’s Bazar', 'কলাতলী, কক্সবাজার'],
  },
  { en: 'Lakeview', bn: 'লেকভিউ', type: 'flat', area: ['Gulshan 2, Dhaka', 'গুলশান ২, ঢাকা'] },
  { en: 'Garden City', bn: 'গার্ডেন সিটি', type: 'land', area: ['Savar, Dhaka', 'সাভার, ঢাকা'] },
  { en: 'Skyline', bn: 'স্কাইলাইন', type: 'flat', area: ['Banani, Dhaka', 'বনানী, ঢাকা'] },
  {
    en: 'Hill Resort',
    bn: 'হিল রিসোর্ট',
    type: 'hotel',
    area: ['Sreemangal, Sylhet', 'শ্রীমঙ্গল, সিলেট'],
  },
  { en: 'Palm Grove', bn: 'পাম গ্রোভ', type: 'flat', area: ['Dhanmondi, Dhaka', 'ধানমন্ডি, ঢাকা'] },
  {
    en: 'Riverbank Plots',
    bn: 'রিভারব্যাংক প্লটস',
    type: 'land',
    area: ['Purbachal Sector 22', 'পূর্বাচল সেক্টর ২২'],
  },
  {
    en: 'Meadows',
    bn: 'মেডোজ',
    type: 'flat',
    area: ['Mirpur DOHS, Dhaka', 'মিরপুর ডিওএইচএস, ঢাকা'],
  },
  {
    en: 'Harbour View',
    bn: 'হারবার ভিউ',
    type: 'hotel',
    area: ['Kuakata, Patuakhali', 'কুয়াকাটা, পটুয়াখালী'],
  },
  {
    en: 'Gulshan Terrace',
    bn: 'গুলশান টেরেস',
    type: 'flat',
    area: ['Gulshan 1, Dhaka', 'গুলশান ১, ঢাকা'],
  },
  { en: 'Green Acres', bn: 'গ্রিন একরস', type: 'land', area: ['Gazipur', 'গাজীপুর'] },
  {
    en: 'Banani Court',
    bn: 'বনানী কোর্ট',
    type: 'flat',
    area: ['Banani DOHS, Dhaka', 'বনানী ডিওএইচএস, ঢাকা'],
  },
  {
    en: 'Marine Bay',
    bn: 'মেরিন বে',
    type: 'hotel',
    area: ['Inani, Cox’s Bazar', 'ইনানী, কক্সবাজার'],
  },
  {
    en: 'Aftabnagar Homes',
    bn: 'আফতাবনগর হোমস',
    type: 'flat',
    area: ['Aftabnagar, Dhaka', 'আফতাবনগর, ঢাকা'],
  },
  {
    en: 'Lake Park Plots',
    bn: 'লেক পার্ক প্লটস',
    type: 'land',
    area: ['Purbachal Sector 9', 'পূর্বাচল সেক্টর ৯'],
  },
  {
    en: 'Bashundhara Grand',
    bn: 'বসুন্ধরা গ্র্যান্ড',
    type: 'flat',
    area: ['Block G, Bashundhara R/A', 'ব্লক জি, বসুন্ধরা আ/এ'],
  },
  {
    en: 'Tea Garden Retreat',
    bn: 'টি গার্ডেন রিট্রিট',
    type: 'hotel',
    area: ['Jaflong, Sylhet', 'জাফলং, সিলেট'],
  },
]

const IMAGES: Record<BaseType, ImageKey[]> = {
  land: ['aerial', 'masterplan'],
  flat: ['towers', 'tower', 'interior', 'villa'],
  hotel: ['villa', 'tower', 'interior'],
}
const TEMPLATE: Record<BaseType, string> = { land: 'land', flat: 'flat', hotel: 'hotel' }
const FLAT_STATUS = ['ready', 'construction', 'upcoming'] as const
const MONTHS: [string, string][] = [
  ['March', 'মার্চ'],
  ['June', 'জুন'],
  ['September', 'সেপ্টেম্বর'],
  ['December', 'ডিসেম্বর'],
]

const CAT_PRICE = Object.fromEntries(demoCategories.map((c) => [c.key, c.price])) as Record<
  CategoryKey,
  number
>
const ROWS: Record<BaseType, CategoryKey[][]> = {
  land: [
    ['land-5', 'land-3', 'land-3', 'land-3', 'land-5'],
    ['land-3', 'land-5', 'land-10', 'land-5', 'land-3'],
  ],
  flat: [['flat-1200', 'flat-1500', 'flat-1500', 'flat-1200']],
  hotel: [['hotel-studio', 'hotel-suite', 'hotel-suite', 'hotel-studio', 'hotel-studio']],
}

/** Lakh / crore text in English and Bangla: 9600000 → ["৳96 Lakh", "৳৯৬ লাখ"]. */
const takaText = (n: number): [string, string] => {
  if (n >= 10_000_000) {
    const v = +(n / 10_000_000).toFixed(2)
    return [`৳${v} Crore`, `৳${bn(v)} কোটি`]
  }
  const v = Math.round(n / 100_000)
  return [`৳${v} Lakh`, `৳${bn(v)} লাখ`]
}

const STATUS = ['available', 'available', 'sold', 'available', 'reserved', 'available', 'sold']

let cellNo = 0
const cid = (p: string) => `x${p}${++cellNo}`

/** A plot grid with this property's own prices (category price × factor) and mixed statuses. */
const grid = (
  type: BaseType,
  cats: Partial<Record<CategoryKey, number>>,
  factor: number,
  seed: number,
) => {
  const tabs =
    type === 'land' ? ['Block A', 'Block B'] : type === 'flat' ? ['Tower 1'] : ['Floors 2–4']
  let k = seed
  return {
    tabs: tabs.map((name, t) => {
      const floors =
        type === 'land'
          ? ROWS.land
          : Array.from({ length: type === 'flat' ? 6 : 3 }, () => ROWS[type][0])
      return {
        id: cid('tab'),
        name,
        ...(type !== 'hotel'
          ? { prefix: type === 'land' ? String.fromCharCode(65 + t) : 'T1' }
          : {}),
        rows: floors.map((row) => ({
          id: cid('row'),
          columns: row.length,
          isRoad: false,
          cells: row.map((key, c) => {
            const status = STATUS[k++ % STATUS.length]
            const overrides: Record<string, unknown> = {
              price: Math.round((CAT_PRICE[key] * factor) / 100_000) * 100_000,
            }
            if (status !== 'available') overrides.status = status
            if (type === 'land' && (c === 0 || c === row.length - 1) && t === 0)
              overrides.cornerPremium = true
            return { id: cid('c'), kind: 'box', categoryId: String(cats[key]), overrides }
          }),
        })),
      }
    }),
  }
}

const TYPE_WORDS: Record<BaseType, [string, string]> = {
  land: ['Residential plots', 'আবাসিক প্লট'],
  flat: ['Apartments', 'অ্যাপার্টমেন্ট'],
  hotel: ['Hotel shares', 'হোটেল শেয়ার'],
}

const SECOND: Record<
  BaseType,
  { title: [string, string]; text: [string, string]; amenities: [string, string][] }
> = {
  land: {
    title: [
      'Ready plots with roads, drains and clean papers.',
      'রাস্তা, ড্রেন ও পরিষ্কার কাগজসহ তৈরি প্লট।',
    ],
    text: [
      'A planned plot project with 30–40 ft roads, underground utilities and a RAJUK-approved layout. Build your home whenever you are ready.',
      '৩০–৪০ ফুট রাস্তা, ভূগর্ভস্থ ইউটিলিটি ও রাজউক অনুমোদিত লে-আউটসহ পরিকল্পিত প্লট প্রকল্প। প্রস্তুত হলেই বাড়ি বানান।',
    ],
    amenities: [
      ['Gated entry', 'গেটেড প্রবেশ'],
      ['Underground utilities', 'ভূগর্ভস্থ ইউটিলিটি'],
      ['Park & playground', 'পার্ক ও খেলার মাঠ'],
      ['Mosque', 'মসজিদ'],
      ['Street lighting', 'রাস্তার আলো'],
    ],
  },
  flat: {
    title: ['Bright homes, planned for daily life.', 'দৈনন্দিন জীবনের জন্য পরিকল্পিত আলো-ঝলমলে বাড়ি।'],
    text: [
      'Apartments with cross-ventilation, a rooftop garden and full generator backup. Every unit has its own parking bay.',
      'আড়াআড়ি বাতাস চলাচল, ছাদবাগান ও পূর্ণ জেনারেটর ব্যাকআপসহ অ্যাপার্টমেন্ট। প্রতিটি ইউনিটে নিজস্ব পার্কিং।',
    ],
    amenities: [
      ['Rooftop garden', 'ছাদবাগান'],
      ['Generator backup', 'জেনারেটর ব্যাকআপ'],
      ['Lift', 'লিফট'],
      ['Parking', 'পার্কিং'],
      ['CCTV & reception', 'সিসিটিভি ও রিসেপশন'],
    ],
  },
  hotel: {
    title: ['Own a room. Earn while you holiday.', 'একটি রুমের মালিক হোন। ছুটিতেও আয় করুন।'],
    text: [
      'Managed hotel rooms you own as a share. The operator rents them out and you receive your part of the income.',
      'শেয়ার হিসেবে মালিকানাধীন পরিচালিত হোটেল রুম। অপারেটর ভাড়া দেয় আর আপনি আয়ের অংশ পান।',
    ],
    amenities: [
      ['Pool', 'সুইমিং পুল'],
      ['Restaurant', 'রেস্তোরাঁ'],
      ['Managed rentals', 'পরিচালিত ভাড়া'],
      ['Sea or hill view', 'সমুদ্র বা পাহাড়ের দৃশ্য'],
    ],
  },
}

export type ExtraProperty = {
  slug: string
  type: BaseType
  template: string
  tree: Record<string, unknown>
  propertySection: Record<string, unknown>
}

/** Reads "--properties=N" (default 9, 0–60). */
export const extraCountFromArgs = (argv: string[]) => {
  const arg = argv.find((a) => a.startsWith('--properties='))
  const n = arg ? Number(arg.split('=')[1]) : 9
  return Number.isFinite(n) ? Math.max(0, Math.min(60, Math.round(n))) : 9
}

export const extraProperties = (
  count: number,
  cats: Partial<Record<CategoryKey, number>>,
): ExtraProperty[] =>
  Array.from({ length: count }, (_, i) => {
    const p = POOL[i % POOL.length]
    const round = Math.floor(i / POOL.length)
    const en = `GCL ${p.en}${round ? ` ${round + 1}` : ''}`
    const bnName = `জিসিএল ${p.bn}${round ? ` ${bn(round + 1)}` : ''}`
    const slug = en
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
    const factor = 0.75 + ((i * 37) % 70) / 100 // 0.75 – 1.44: each property has its own prices
    const year = 2026 + (i % 4)
    const [mEn, mBn] = MONTHS[i % MONTHS.length]
    const imgs = IMAGES[p.type]
    const second = SECOND[p.type]
    const words = TYPE_WORDS[p.type]
    const minCat = Math.min(...ROWS[p.type].flat().map((k) => CAT_PRICE[k]))
    const [fromEn, fromBn] = takaText(Math.round((minCat * factor) / 100_000) * 100_000)
    const status = p.type === 'flat' ? FLAT_STATUS[i % FLAT_STATUS.length] : undefined
    const sizes: Record<BaseType, [string, string]> = {
      land: ['3 · 5 · 10 katha', '৩ · ৫ · ১০ কাঠা'],
      flat: ['1,200 · 1,500 sqft', '১,২০০ · ১,৫০০ বর্গফুট'],
      hotel: ['450 · 750 sqft', '৪৫০ · ৭৫০ বর্গফুট'],
    }

    return {
      slug,
      type: p.type,
      template: TEMPLATE[p.type],
      propertySection: grid(p.type, cats, factor, i * 3),
      tree: {
        title: l(en, bnName),
        cardLabel: l(`${p.en} · ${words[0]}`, `${p.bn} · ${words[1]}`),
        ...(status ? { projectStatus: status } : {}),
        location: l(p.area[0], p.area[1]),
        startingPrice: l(
          p.type === 'land' ? `${fromEn} / plot` : fromEn,
          p.type === 'land' ? `${fromBn} / প্লট` : fromBn,
        ),
        plotSizes: l(sizes[p.type][0], sizes[p.type][1]),
        plotHandover: l(`${mEn} ${year}`, `${mBn} ${bn(year)}`),
        featuredImage: img(imgs[i % imgs.length]),
        heroBadges: [{ text: l('Demo property', 'ডেমো প্রপার্টি') }, { text: l(words[0], words[1]) }],
        secondSection: {
          title: l(second.title[0], second.title[1]),
          text: l(second.text[0], second.text[1]),
          amenities: second.amenities.map(([a, b]) => ({ text: l(a, b) })),
        },
      },
    }
  })
