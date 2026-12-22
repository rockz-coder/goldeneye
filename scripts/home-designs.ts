/**
 * Goldeneye: the two red + gold home designs.
 *   Home   (/)       = design 1 "Logo window"
 *   Home 2 (/home-2) = design 2 "Red skyline"
 * Also sets the Home submenu, the footer links and the footer word.
 *
 *   npm run home:designs                 save the pages as DRAFTS (menu and footer do not change)
 *   npm run home:designs -- --publish    publish both pages + menu + footer
 *
 * Run again: pages that already have their design are left alone.
 * The Home page as it was stays in Admin → Pages → Home → Versions.
 */
import config from '@payload-config'
import { type Payload, getPayload } from 'payload'

import type { Page } from '@/payload-types'

type Block = Page['layout'][number]
type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const publish = process.argv.includes('--publish')
const context = { disableRevalidate: true }

/** Copy without the row ids, so the second page gets its own rows. */
const copy = <T>(value: T): T =>
  JSON.parse(JSON.stringify(value, (k, v) => (k === 'id' ? undefined : v)))

const savePages = async (payload: Payload, home: Page, second?: Page) => {
  const media = async (filename: string) => {
    const res = await payload.find({
      collection: 'media',
      where: { filename: { equals: filename } },
      depth: 0,
      limit: 1,
    })
    if (!res.docs[0]) throw new Error(`Media ${filename} not found`)
    return res.docs[0].id
  }
  const project = async (slug: string) => {
    const res = await payload.find({
      collection: 'projects',
      where: { slug: { equals: slug } },
      depth: 0,
      limit: 1,
    })
    if (!res.docs[0]) throw new Error(`Property ${slug} not found`)
    return res.docs[0].id
  }

  const get = <T extends Block['blockType']>(type: T, pick?: (b: Of<T>) => boolean) => {
    const b = home.layout.find((x) => x.blockType === type && (!pick || pick(x as Of<T>)))
    if (!b) throw new Error(`Home has no ${type}`)
    return copy(b) as Of<T>
  }
  const hero = get('geHomeHero')
  const checks = get('geSteps', (b) => b.style === 'ledger')
  const steps = get('geSteps', (b) => b.style === 'journey')
  const sites = get('geSites')
  const who = get('geImageText')
  const stats = get('geStats')
  const bento = get('geBento')
  const plan = get('geMasterPlan')
  const video = get('geVideo')
  const tracker = get('geTracker')
  const emi = get('geEmi')
  const nrb = get('geFeaturePanel')
  const compare = get('geCompare')
  const quotes = get('geTestimonials')
  const marquee = get('geMarquee')
  const visit = get('geVisitForm')
  const news = get('geNews')
  const faq = get('geAccordion')
  const cta = get('geCtaBand')

  const [interior, villa, tower, land] = await Promise.all(
    ['demo-interior.jpg', 'demo-villa.jpg', 'demo-tower.jpg', 'site-pushpodhara.jpg'].map(media),
  )
  const building = await Promise.all(['gcl-skyline', 'gcl-riviera', 'gcl-palm-grove'].map(project))

  // Short texts for the new sections (all editable in the admin)
  const shortChecks = {
    ...checks,
    steps: (checks.steps || []).map((s, i) => ({
      ...s,
      text: [
        'The approval number and sanctioned drawings are on every project page.',
        'Khatian, mutation and the 25-year title chain, shared with your lawyer before booking.',
        '11 of our 12 projects were handed over on or before the contract date.',
        'Two-year warranty, with a named service engineer for each building.',
      ][i],
    })),
  }
  const shortSteps = {
    ...steps,
    steps: [
      { title: 'Explore', text: 'Compare projects, floor plans and real prices online.' },
      { title: 'Visit', text: 'Free pickup for site visits. Bring your lawyer.' },
      { title: 'Book', text: 'Pay 10% booking money and sign a fixed-price agreement.' },
      {
        title: 'Move in',
        text: '140-point inspection, registration help and two years of warranty.',
      },
    ],
  }
  const whoText =
    'We started in 2009 with one six-storey building in Mirpur. Today 2,500 families live in homes we planned around light, fresh air and the people next door.'
  const planText =
    'GCL Green Valley: 42 bighas in Purbachal, with plots of 3, 5 and 10 katha, 40-ft roads, a school plot and a mosque.'
  const planButton = [
    { label: 'Pick your plot', url: '/projects/gcl-green-valley#plots', style: 'solid' as const },
  ]
  const nrbButtons = (nrb.buttons || []).map((b, i) => ({
    ...b,
    style: i === 0 ? ('solid' as const) : ('outline' as const),
  }))

  const layout1: Block[] = [
    {
      ...hero,
      heading: 'Homes, land and hotels. *One name* behind them.',
      text: 'Approved apartments, ready plots and hotel shares, with every paper open to you before you pay.',
      buttons: [
        { label: 'See all projects', url: '/projects', style: 'solid' },
        { label: 'Book a site visit', url: '#visit', style: 'outline' },
      ],
      photos: [{ image: tower }, { image: villa }],
    },
    {
      ...stats,
      items: [
        { value: '17', suffix: '', label: 'years in Dhaka' },
        { value: '12', suffix: '', label: 'projects handed over' },
        { value: '2,500', suffix: '+', label: 'families at home' },
      ],
    },
    shortChecks,
    { ...sites, heading: 'One group. *Four more websites.*' },
    { ...who, image: interior, text: whoText },
    {
      ...tracker,
      heading: 'See exactly where your home stands.',
      note: 'New site photos every week, and the cast date of every floor. The engineer’s report comes to you on the 1st of each month.',
      properties: [building[1], building[0], building[2]],
    },
    { ...video, heading: 'Walk through your future home before it is built.' },
    { ...plan, text: planText, buttons: planButton },
    { ...bento, heading: 'Everything you need, a lift ride away.' },
    { ...emi, heading: 'Know your monthly number before you visit.' },
    { ...shortSteps, heading: 'From first visit to keys in hand.' },
    { ...nrb, buttons: nrbButtons },
    compare,
    quotes,
    marquee,
    visit,
    { ...faq, heading: 'Questions buyers ask first' },
    news,
  ]

  const layout2: Block[] = [
    {
      ...hero,
      heading: 'Flats.\nLand.\nHotel\nshares.',
      text: 'Three ways to own property in Bangladesh, from one company you can visit and check.',
      buttons: [{ label: 'See all projects', url: '/projects', style: 'gold' }],
      photos: [
        {
          image: interior,
          label: 'Flats',
          note: 'Banani, Purbachal, Uttara',
          url: '/projects?type=flat',
        },
        { image: land, label: 'Land', note: 'Purbachal and Savar', url: '/projects?type=land' },
        {
          image: tower,
          label: 'Hotel shares',
          note: 'Sylhet, Cox’s Bazar',
          url: '/projects?type=hotel',
        },
      ],
    },
    { ...shortChecks, heading: 'Check us before you pay a single taka.' },
    { ...sites, heading: 'Four more addresses online.' },
    { ...who, image: villa, text: whoText },
    {
      ...stats,
      items: [
        { value: '17', suffix: '', label: 'years in Dhaka' },
        { value: '12', suffix: '', label: 'projects done' },
        { value: '3.1', suffix: 'M', label: 'sq ft delivered' },
      ],
    },
    {
      ...tracker,
      heading: 'Count the floors. That is how far we are.',
      note: 'New site photos every week, and the cast date of every floor.',
      properties: building,
    },
    { ...plan, heading: 'A township around a lake.', text: planText, buttons: planButton },
    { ...bento, heading: 'Everything a lift ride away.' },
    video,
    { ...emi, heading: 'Your home, by the month.' },
    { ...shortSteps, heading: 'Four steps up to your own door.' },
    { ...nrb, heading: 'Buying from abroad? No flight needed.', buttons: nrbButtons },
    compare,
    quotes,
    marquee,
    visit,
    { ...faq, heading: 'Buyers ask us first' },
    news,
    { ...cta, heading: 'Ready to find\nyour home?' },
  ].map((b) => copy(b) as Block)

  const _status = publish ? ('published' as const) : ('draft' as const)
  const data2 = {
    title: 'Home 2',
    slug: 'home-2',
    generateSlug: false,
    hero: { type: 'none' as const },
    homeDesign: 'redSkyline' as const,
    layout: layout2,
    demo: home.demo,
    meta: copy(home.meta),
    _status,
  }
  if (second)
    await payload.update({
      collection: 'pages',
      id: second.id,
      locale: 'en',
      draft: !publish,
      context,
      data: data2,
    })
  else
    await payload.create({
      collection: 'pages',
      locale: 'en',
      draft: !publish,
      context,
      data: data2,
    })
  await payload.update({
    collection: 'pages',
    id: home.id,
    locale: 'en',
    draft: !publish,
    context,
    data: { homeDesign: 'logoWindow', layout: layout1, _status },
  })
  console.log(publish ? 'Published Home and Home 2.' : 'Saved Home and Home 2 as drafts.')
}

const run = async () => {
  const payload = await getPayload({ config })

  const findPage = async (slug: string) =>
    (
      await payload.find({
        collection: 'pages',
        where: { slug: { equals: slug } },
        depth: 0,
        limit: 1,
        locale: 'en',
        draft: false,
      })
    ).docs[0]
  const home = await findPage('home')
  if (!home) throw new Error('No Home page')

  if (home.homeDesign === 'logoWindow')
    console.log('Home already has the new design, pages not changed.')
  else await savePages(payload, home, await findPage('home-2'))

  if (publish) {
    const header = await payload.findGlobal({ slug: 'header', depth: 0, locale: 'en' })
    // /services and /careers have no page yet
    const missing = ['/services', '/careers', '/nrb-desk']
    await payload.updateGlobal({
      slug: 'header',
      locale: 'en',
      context,
      data: {
        navItems: (header.navItems || [])
          .filter((n) => !missing.includes(n.link?.url || ''))
          .map((n) =>
            n.link?.url === '/'
              ? {
                  ...n,
                  children: [
                    { label: 'Home 1', url: '/' },
                    { label: 'Home 2', url: '/home-2' },
                  ],
                }
              : n,
          ),
      },
    })
    const footer = await payload.findGlobal({ slug: 'footer', depth: 0, locale: 'en' })
    const columns = (footer.columns || []).map((c) => ({
      ...c,
      links: (c.links || []).filter((l) => !missing.includes(l.link?.url || '')),
    }))
    const link = (label: string, url: string) => ({
      link: { type: 'custom' as const, url, label },
      highlight: false,
    })
    const company = columns.find((c) => c.title === 'Company')
    if (company && !company.links.some((l) => l.link?.url === '/contact')) {
      company.links.push(
        link('Homeowner stories', '/homeowner-stories'),
        link('Contact', '/contact'),
      )
      const buyers = columns.find((c) => c.title === 'For buyers')
      if (buyers) buyers.links = buyers.links.filter((l) => l.link?.url !== '/homeowner-stories')
    }
    if (!columns.some((c) => c.title === 'Our websites'))
      columns.push({
        title: 'Our websites',
        links: (
          home.layout.find((b): b is Of<'geSites'> => b.blockType === 'geSites')?.items || []
        ).map((s) => ({
          link: { type: 'custom' as const, url: s.url, label: s.name, newTab: true },
          highlight: false,
        })),
      })
    await payload.updateGlobal({
      slug: 'footer',
      locale: 'en',
      context,
      data: { columns, wordmark: 'Goldeneye' },
    })
    console.log('Menu and footer updated.')
  }
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
