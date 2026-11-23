/**
 * Goldeneye: one-time rebrand of the SAVED content to "GCL Property" (Nov 2026).
 * Run once:  node --env-file=.env --import tsx scripts/rebrand-gcl.ts
 *
 * - Replaces the old brand in texts, links and emails of pages, properties, templates,
 *   categories, gallery tags, forms and the Header / Footer / Properties page settings,
 *   in English and Bangla (each language separately — Bangla is never filled from English).
 * - Old property addresses (/projects/goldeneye-…) get a redirect to the new ones.
 * - Form Submissions (leads) are records and are NOT changed.
 * - Safe to run again: documents without the old brand are skipped.
 */
import config from '@payload-config'
import { type CollectionSlug, type GlobalSlug, getPayload } from 'payload'

const PROJ_EN = '(Riviera|Green Valley|Bay Suites|Heights|Orchid|Tower|Shapla|Kadam|Horizon)'
const PROJ_BN = '(রিভিয়েরা|গ্রিন|বে |হাইটস|অর্কিড|টাওয়ার|শাপলা|কদম|হরাইজন)'

const RULES: [RegExp, string][] = [
  [/Goldeneye Developers Limited/g, 'GCL Property'],
  [/Goldeneye Developers/g, 'GCL Property'],
  [/goldeneyedev\.com/g, 'gclproperty.com'],
  [/goldeneye-(?=[a-z])/g, 'gcl-'],
  [new RegExp(`\\bGoldeneye(?= ${PROJ_EN})`, 'g'), 'GCL'],
  [/\bGoldeneye\b/g, 'GCL Property'],
  [/গোল্ডেনআই ডেভেলপার্স লিমিটেড/g, 'জিসিএল প্রপার্টি'],
  [/গোল্ডেনআইয়ের/g, 'জিসিএল প্রপার্টির'],
  [new RegExp(`গোল্ডেনআই(?= ${PROJ_BN})`, 'g'), 'জিসিএল'],
  [/গোল্ডেনআই/g, 'জিসিএল প্রপার্টি'],
]

// Media is not touched, so links (url) are rebranded too
const SKIP_KEYS = new Set(['id', 'createdAt', 'updatedAt', 'globalType', 'sizes', 'filename'])

const fix = (text: string) => RULES.reduce((t, [re, to]) => t.replace(re, to), text)

/** Deep copy with the rules applied to every string. */
const rebrand = (value: unknown, key = ''): unknown => {
  if (typeof value === 'string') return SKIP_KEYS.has(key) ? value : fix(value)
  if (Array.isArray(value)) return value.map((v) => rebrand(v))
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, rebrand(v, k)]),
    )
  }
  return value
}

const strip = (doc: Record<string, unknown>) => {
  const { id: _id, createdAt: _c, updatedAt: _u, globalType: _g, ...rest } = doc
  return rest
}

const COLLECTIONS: CollectionSlug[] = [
  'pages',
  'projects',
  'property-types',
  'property-categories',
  'gallery-tags',
  'forms',
]
const GLOBALS: GlobalSlug[] = ['header', 'footer', 'properties-page']
const LOCALES = ['en', 'bn'] as const
const context = { disableRevalidate: true }

const run = async () => {
  const payload = await getPayload({ config })
  console.log('Rebrand saved content → GCL Property')
  const oldSlugs = new Map<string, string>()

  for (const locale of LOCALES) {
    for (const collection of COLLECTIONS) {
      const res = await payload.find({
        collection,
        locale,
        fallbackLocale: false,
        depth: 0,
        limit: 1000,
        pagination: false,
        draft: true,
        context,
      } as never)
      let changed = 0
      for (const doc of res.docs as unknown as Record<string, unknown>[]) {
        const before = JSON.stringify(doc)
        const after = rebrand(doc) as Record<string, unknown>
        if (JSON.stringify(after) === before) continue
        if (collection === 'projects' && doc.slug !== after.slug && typeof doc.slug === 'string')
          oldSlugs.set(doc.slug, after.slug as string)
        await payload.update({
          collection,
          id: doc.id as number,
          locale,
          data: strip(after) as never,
          depth: 0,
          context,
          ...(doc._status === 'draft' ? { draft: true } : {}),
        } as never)
        changed++
      }
      console.log(`  ${locale} · ${collection}: ${changed} updated`)
    }
    for (const slug of GLOBALS) {
      const doc = (await payload.findGlobal({
        slug,
        locale,
        fallbackLocale: false,
        depth: 0,
      } as never)) as unknown as Record<string, unknown>
      const after = rebrand(doc) as Record<string, unknown>
      if (JSON.stringify(after) === JSON.stringify(doc)) {
        console.log(`  ${locale} · ${slug}: no change`)
        continue
      }
      await payload.updateGlobal({ slug, locale, data: strip(after) as never, depth: 0, context })
      console.log(`  ${locale} · ${slug}: updated`)
    }
  }

  // Old property addresses keep working
  for (const [from, to] of oldSlugs) {
    const path = `/projects/${from}`
    const found = await payload.find({
      collection: 'redirects',
      where: { from: { equals: path } },
      limit: 1,
      depth: 0,
    })
    if (found.docs[0]) continue
    // db.create skips the template's cache hook, which only works inside the running website
    await payload.db.create({
      collection: 'redirects',
      data: { from: path, to: { type: 'custom', url: `/projects/${to}` } },
    })
    console.log(`  redirect: ${path} → /projects/${to}`)
  }

  console.log('Done.')
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
