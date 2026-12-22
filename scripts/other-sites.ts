/**
 * Goldeneye: puts the "Our other websites" section on the Home page, in the place of the
 * "Flagship projects" slider.
 *
 *   npm run home:sites                 save as a DRAFT (the live page does not change)
 *   npm run home:sites -- --publish    publish it
 *
 * The page as it was stays in Admin → Pages → Home → Versions ("Restore this version").
 */
import config from '@payload-config'
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'

import type { GeSitesBlock } from '@/payload-types'

const publish = process.argv.includes('--publish')
const context = { disableRevalidate: true }

const run = async () => {
  const payload = await getPayload({ config })

  // Photos and logos from .seed-images, added to Media once
  const media = async (file: string, alt: string) => {
    const found = await payload.find({
      collection: 'media',
      where: { alt: { equals: alt } },
      depth: 0,
      limit: 1,
    })
    if (found.docs[0]) return found.docs[0].id
    const filePath = path.resolve('.seed-images', file)
    if (!fs.existsSync(filePath)) throw new Error(`Missing ${filePath}`)
    const made = await payload.create({ collection: 'media', data: { alt }, filePath, context })
    return made.id
  }

  const block: GeSitesBlock = {
    blockType: 'geSites',
    eyebrow: 'Our other websites',
    heading: 'Four more places\nto *call your own.*',
    text: 'Flats, land and hotel shares. Each one has its own website, with prices, photos and plans.',
    items: [
      {
        name: 'The Bay Icon',
        kind: 'Hotel shares in Cox’s Bazar',
        text: 'Own a share of a 5-star hotel at Sugandha Point, from just 50 sft.',
        url: 'https://the-bay-icon.vercel.app',
        color: '#1e2363',
        image: await media('site-bay-icon.jpg', 'The Bay Icon hotel building'),
        logo: await media('logo-bay-icon.png', 'The Bay Icon logo'),
      },
      {
        name: 'Pushpo Homes',
        kind: 'Flats in Dhaka',
        text: 'RAJUK-approved apartments in Bashundhara, Purbachal and Uttara, ready or under construction.',
        url: 'https://pushpo-homes-ltd.vercel.app',
        color: '#0d4f43',
        image: await media('site-pushpo-homes.jpg', 'Living room of a Pushpo Homes flat'),
        logo: await media('logo-pushpo-homes.png', 'Pushpo Homes logo'),
      },
      {
        name: 'Pushpodhara Properties',
        kind: 'Land and plots around Dhaka',
        text: 'Ready plots in planned projects at Purbachal, Keraniganj and Savar, with easy installments.',
        url: 'https://pushpodhara.vercel.app',
        color: '#5a1c22',
        image: await media('site-pushpodhara.jpg', 'Plots of land seen from above'),
        logo: await media('logo-pushpodhara.png', 'Pushpodhara Properties logo'),
      },
      {
        name: 'Dhaka Western Valley',
        kind: 'Residential plots at Hemayetpur, Savar',
        text: 'A 350-bigha planned town on the Dhaka–Aricha side. Choose your exact plot on a live map.',
        url: 'https://dhaka-western-valley.vercel.app',
        color: '#2b2418',
        image: await media('site-western-valley.jpg', 'A modern house in the evening'),
        logo: await media('logo-western-valley.png', 'Dhaka Western Valley logo'),
      },
    ],
  }

  const found = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    depth: 0,
    limit: 1,
    locale: 'en',
    draft: false,
  })
  const page = found.docs[0]
  if (!page) throw new Error('No Home page')

  const at = page.layout.findIndex(
    (b) => b.blockType === 'geSites' || b.blockType === 'geProjects',
  )
  if (at < 0) throw new Error('No properties slider on the Home page')
  await payload.update({
    collection: 'pages',
    id: page.id,
    locale: 'en',
    draft: !publish,
    context,
    data: {
      _status: publish ? 'published' : 'draft',
      layout: page.layout.map((b, i) => (i === at ? block : b)),
    },
  })

  // give the photo uploads time to finish
  await new Promise((r) => setTimeout(r, 6000))
  console.log(publish ? 'Published.' : 'Saved as a draft. Add "-- --publish" to publish.')
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
