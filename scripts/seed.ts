/**
 * Goldeneye: demo content.  Run:  npm run seed
 *
 * - Safe to run more than once: demo documents are found again (by their key and the
 *   "Demo content" mark) and updated, never duplicated.
 * - Everything it creates has "Demo content" ticked (Filters → Demo content = true),
 *   and demo images have alt text starting with "Demo ·". Delete them by hand any time.
 * - It never changes or deletes your own (non-demo) documents.
 */
import config from '@payload-config'
import fs from 'node:fs'
import path from 'node:path'
import { type CollectionSlug, getPayload, type Payload, type Where } from 'payload'

import {
  type CategoryKey,
  type ImageKey,
  type L,
  demoCategories,
  demoImages,
  demoTypes,
  greenValleyDetails,
  greenValleyGallery,
  l,
  rivieraDetails,
} from './seed-data'

type Locale = 'en' | 'bn'
type Doc = Record<string, unknown> & { id: number }
type Cell = Record<string, unknown>

const context = { disableRevalidate: true } // no website cache to refresh from a script
const IMAGE_DIR = path.resolve(process.cwd(), 'src/endpoints/seed')

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const isL = (v: unknown): v is L => !!v && typeof v === 'object' && (v as L).__l === true
const isImg = (v: unknown): v is { __img: ImageKey } =>
  !!v && typeof v === 'object' && '__img' in (v as object)

/** Turns the content tree into plain data for one language (and image keys into media ids). */
const forLocale = (value: unknown, locale: Locale, images: Record<ImageKey, number>): unknown => {
  if (isL(value)) return value[locale]
  if (isImg(value)) return images[value.__img]
  if (Array.isArray(value)) return value.map((v) => forLocale(v, locale, images))
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, forLocale(v, locale, images)]),
    )
  return value
}

/**
 * Copies row ids from the saved English document into the Bangla data, so the Bangla
 * update fills the SAME array rows / blocks instead of creating new ones.
 */
const withIds = (bn: unknown, saved: unknown): unknown => {
  if (Array.isArray(bn))
    return bn.map((item, i) => withIds(item, Array.isArray(saved) ? saved[i] : undefined))
  if (bn && typeof bn === 'object') {
    const s = (saved && typeof saved === 'object' ? saved : {}) as Record<string, unknown>
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(bn)) out[k] = withIds(v, s[k])
    if (!('id' in out) && typeof s.id === 'string') out.id = s.id
    return out
  }
  return bn
}

/** Create or update one demo document in English, then fill in Bangla. */
const upsert = async (
  payload: Payload,
  collection: CollectionSlug,
  key: Where,
  tree: Record<string, unknown>,
  images: Record<ImageKey, number>,
  extra: Record<string, unknown> = {},
): Promise<Doc> => {
  const en = { ...(forLocale(tree, 'en', images) as Record<string, unknown>), ...extra, demo: true }
  const bn = { ...(forLocale(tree, 'bn', images) as Record<string, unknown>), ...extra }

  const found = await payload.find({
    collection,
    where: { and: [{ demo: { equals: true } }, key] },
    limit: 1,
    depth: 0,
    locale: 'en',
    draft: false,
    context,
  } as never)
  const existing = (found as unknown as { docs: Doc[] }).docs[0]

  const saved = (existing
    ? await payload.update({
        collection,
        id: existing.id,
        data: en,
        locale: 'en',
        depth: 0,
        context,
      } as never)
    : await payload.create({
        collection,
        data: en,
        locale: 'en',
        depth: 0,
        context,
      } as never)) as unknown as Doc

  await payload.update({
    collection,
    id: saved.id,
    data: withIds(bn, saved),
    locale: 'bn',
    depth: 0,
    context,
  } as never)

  return saved
}

/* ------------------------------------------------------------------ */
/* Plot grids                                                          */
/* ------------------------------------------------------------------ */

let cellNo = 0
const cid = (prefix: string) => `${prefix}${++cellNo}`

const STATUS_PATTERN = [
  'available',
  'sold',
  'available',
  'reserved',
  'available',
  'sold',
  'sold',
  'available',
]

const makeGrid = (
  cat: Record<CategoryKey, number>,
  tabs: { name: string; prefix?: string; rows: (string[] | 'ROAD')[] }[],
) => {
  let i = 0
  return {
    tabs: tabs.map((tab) => ({
      id: cid('tab'),
      name: tab.name,
      ...(tab.prefix ? { prefix: tab.prefix } : {}),
      rows: tab.rows.map((row) => {
        if (row === 'ROAD') {
          return {
            id: cid('row'),
            columns: 6,
            isRoad: true,
            cells: Array.from({ length: 6 }, () => ({ id: cid('c'), kind: 'empty' })),
          }
        }
        return {
          id: cid('row'),
          columns: row.length,
          isRoad: false,
          cells: row.map((code): Cell => {
            if (code === 'road') return { id: cid('c'), kind: 'road' }
            if (code === '-') return { id: cid('c'), kind: 'empty' }
            // code: "<categoryKey>[*][!]"  * = corner plot, ! = the one customized box
            const corner = code.includes('*')
            const custom = code.includes('!')
            const key = code.replace(/[*!]/g, '') as CategoryKey
            const status = STATUS_PATTERN[i++ % STATUS_PATTERN.length]
            const overrides: Record<string, unknown> = {}
            if (status !== 'available') overrides.status = status
            if (corner) overrides.cornerPremium = true
            if (custom) {
              overrides.status = 'available'
              overrides.price = 38000000
              overrides.title = { en: '10 Katha · lake view', bn: '১০ কাঠা · লেক ভিউ' }
            }
            return {
              id: cid('c'),
              kind: 'box',
              categoryId: String(cat[key]),
              ...(Object.keys(overrides).length ? { overrides } : {}),
            }
          }),
        }
      }),
    })),
  }
}

/* ------------------------------------------------------------------ */
/* Run                                                                 */
/* ------------------------------------------------------------------ */

const run = async () => {
  const payload = await getPayload({ config })
  const log = (msg: string) => console.log(`  ${msg}`)
  console.log('Goldeneye demo seed')

  // 1. Images
  const images = {} as Record<ImageKey, number>
  for (const [key, { file, alt }] of Object.entries(demoImages) as [
    ImageKey,
    { file: string; alt: string },
  ][]) {
    const found = await payload.find({
      collection: 'media',
      where: { alt: { equals: alt } },
      limit: 1,
      depth: 0,
    })
    if (found.docs[0]) {
      images[key] = found.docs[0].id as number
      continue
    }
    const data = fs.readFileSync(path.join(IMAGE_DIR, file))
    const media = await payload.create({
      collection: 'media',
      data: { alt },
      file: { data, mimetype: 'image/webp', name: `demo-${file}`, size: data.length },
      context,
    })
    images[key] = media.id as number
  }
  log(`images: ${Object.keys(images).length}`)

  // 2. Property Categories
  const cat = {} as Record<CategoryKey, number>
  for (const { key, ...tree } of demoCategories) {
    const doc = await upsert(
      payload,
      'property-categories',
      { and: [{ title: { equals: tree.title.en } }, { baseType: { equals: tree.baseType } }] },
      tree as Record<string, unknown>,
      images,
    )
    cat[key] = doc.id
  }
  log(`property categories: ${Object.keys(cat).length}`)

  // 3. Property Types (templates)
  const types: Record<string, number> = {}
  for (const type of demoTypes) {
    const doc = await upsert(
      payload,
      'property-types',
      { slug: { equals: type.slug } },
      type as never,
      images,
    )
    types[type.slug] = doc.id
  }
  log(`property types: ${Object.keys(types).join(', ')}`)

  // 4. Properties
  const greenValley = await upsert(
    payload,
    'projects',
    { slug: { equals: 'goldeneye-green-valley' } },
    {
      ...greenValleyDetails,
      slug: 'goldeneye-green-valley',
      featuredImage: { __img: 'hero' },
      propertyType: types.land,
      sections: [greenValleyGallery],
    },
    images,
    {
      _status: 'published',
      propertySection: makeGrid(cat, [
        {
          name: 'Block A',
          prefix: 'A',
          rows: [
            ['land-5*', 'land-3', 'land-3', 'land-3', 'land-3', 'land-5*'],
            'ROAD',
            ['land-5', 'land-3', 'land-10!', 'road', 'land-3', 'land-5'],
            ['land-5*', 'land-3', 'land-3', 'land-10', 'land-3', 'land-5*'],
          ],
        },
        {
          name: 'Block B',
          prefix: 'B',
          rows: [
            ['land-10*', 'land-5', 'land-5', 'land-5', 'land-10*'],
            'ROAD',
            ['land-3', 'land-3', 'road', 'land-3', 'land-3'],
            ['land-3', 'land-3', '-', 'land-3', 'land-3'],
          ],
        },
      ]),
    },
  )
  log(`property: Goldeneye Green Valley (id ${greenValley.id}) — own Gallery`)

  const riviera = await upsert(
    payload,
    'projects',
    { slug: { equals: 'goldeneye-riviera' } },
    {
      ...rivieraDetails,
      slug: 'goldeneye-riviera',
      featuredImage: { __img: 'one' },
      propertyType: types.flat,
    },
    images,
    {
      _status: 'published',
      sections: [],
      propertySection: makeGrid(cat, [
        {
          name: 'Building 1',
          rows: [
            ['flat-1200', 'flat-1500', 'flat-1500', 'flat-1200'],
            ['flat-1200', 'flat-1500', 'flat-1500', 'flat-1200'],
            ['flat-1200', 'flat-1500', 'flat-1500', 'flat-1200'],
            ['flat-1200', 'flat-1500', 'flat-1500', 'flat-1200'],
            ['flat-1200', 'flat-1500', 'flat-1500', 'flat-1200'],
          ],
        },
      ]),
    },
  )
  log(`property: Goldeneye Riviera (id ${riviera.id}) — uses the template Gallery`)

  console.log('Done. In the admin use Filters → "Demo content" is true to find demo documents.')
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})

// keep `l` referenced for editors that open this file first
void l
