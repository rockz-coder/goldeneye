/**
 * Goldeneye: puts the new hero design on the Home page.
 *
 *   npm run hero:new                 save as a DRAFT (the live page does not change)
 *   npm run hero:new -- --publish    publish it
 *
 * The page as it was stays in Admin → Pages → Home → Versions: open the older version and
 * click "Restore this version" to get the classic hero with its own text and photo back.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import type { Page } from '@/payload-types'

const publish = process.argv.includes('--publish')
const context = { disableRevalidate: true }

type Hero = Extract<Page['layout'][number], { blockType: 'geHomeHero' }>

const run = async () => {
  const payload = await getPayload({ config })

  const save = async (locale: 'en' | 'bn', change: (hero: Hero) => Hero) => {
    const found = await payload.find({
      collection: 'pages',
      where: { slug: { equals: 'home' } },
      depth: 0,
      limit: 1,
      locale,
      draft: false,
    })
    const page = found.docs[0]
    if (!page) throw new Error('No Home page')
    await payload.update({
      collection: 'pages',
      id: page.id,
      locale,
      draft: !publish,
      context,
      data: {
        _status: publish ? 'published' : 'draft',
        layout: page.layout.map((b) => (b.blockType === 'geHomeHero' ? change(b) : b)),
      },
    })
  }

  await save('en', (hero) => ({
    ...hero,
    newDesign: true,
    eyebrow: 'Construction you can check every week',
    heading: 'Watch your home *rise,* floor by floor.',
    text: 'RAJUK-approved apartments and planned plots across Dhaka. Weekly site photos and the cast date of every floor — before you pay the next installment.',
    featuredLabel: 'Site photos · updated weekly',
    buttons: [
      { label: 'See construction updates', url: '/projects/gcl-riviera#progress', style: 'gold' },
      { label: 'Book a site visit', url: '/book-a-visit', style: 'outline' },
    ],
  }))

  console.log(publish ? 'Published.' : 'Saved as a draft. Add "-- --publish" to publish.')
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
