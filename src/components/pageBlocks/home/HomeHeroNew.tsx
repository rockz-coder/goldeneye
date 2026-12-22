import Link from 'next/link'
import React from 'react'

import { Media } from '@/components/Media'
import { getListingCards } from '@/lib/property/listingData'
import { getProjectPageData } from '@/lib/property/pageData'
import type { GeHomeHeroBlock, Project } from '@/payload-types'
import { cn } from '@/utilities/ui'

import { ButtonRow } from '../buttons'
import { HeadingText, Paragraphs, asMedia } from '../text'

/* Goldeneye: new home hero — building progress, floor by floor. */

const slugOf = (value: unknown): string | null =>
  value && typeof value === 'object' && 'slug' in value ? ((value as Project).slug ?? null) : null

type Row = {
  slug: string
  title: string
  sub: string
  percent: number
  label: string
  done: boolean
}

const progressOf = async (slug: string) => {
  const data = await getProjectPageData(slug, false)
  if (!data) return null
  const section = data.sections.find((s) => s.type === 'constructionProgress')?.data as
    { overallPercent?: number; updates?: { date?: string }[] } | undefined
  return {
    project: data.project,
    percent: Math.min(100, Math.round(Number(section?.overallPercent) || 0)),
    lastUpdate: section?.updates?.[0]?.date ?? null,
  }
}

const HANDOVER: Record<string, string> = {
  ready: 'ready to move in',
  upcoming: 'launching soon',
}

export const HomeHeroNew: React.FC<GeHomeHeroBlock> = async (block) => {
  const img = asMedia(block.image)
  const cards = await getListingCards()
  const featuredSlug = slugOf(block.featured)
  const featured = featuredSlug ? await progressOf(featuredSlug) : null

  // Projects with bars: picked in the admin, else the featured one + one upcoming + one ready
  const picked = (block.heroProjects || []).map(slugOf).filter(Boolean) as string[]
  const flats = cards.filter((c) => c.baseType === 'flat' && c.slug !== featuredSlug)
  const slugs = picked.length
    ? picked
    : ([
        featuredSlug,
        flats.find((c) => c.status === 'upcoming')?.slug,
        flats.find((c) => c.status === 'ready')?.slug,
      ].filter(Boolean) as string[])
  const rows: Row[] = []
  for (const slug of slugs.slice(0, 3)) {
    const card = cards.find((c) => c.slug === slug)
    if (!card) continue
    const done = card.status === 'ready'
    const soon = card.status === 'upcoming'
    const percent = done ? 100 : soon ? 0 : ((await progressOf(slug))?.percent ?? 0)
    rows.push({
      slug,
      title: card.title,
      sub: [
        card.location?.split(/ · |, /)[0],
        HANDOVER[card.status || ''] || (card.handoverYear ? `handover ${card.handoverYear}` : null),
      ]
        .filter(Boolean)
        .join(' · '),
      percent,
      label: done ? 'Done' : soon ? 'Soon' : `${percent}%`,
      done,
    })
  }

  // "Floor 11 of 18" in the small note drives the floor ruler; else the percent does
  const floors = block.featuredNote?.match(/floor\s+(\d+)\s+of\s+(\d+)/i)
  const total = Math.min(40, floors ? Math.max(1, Number(floors[2])) : 18)
  const built = floors
    ? Math.min(total, Number(floors[1]))
    : Math.round((total * (featured?.percent || 0)) / 100)
  const updated = featured?.lastUpdate
    ? new Date(featured.lastUpdate).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null

  return (
    <section className="overflow-hidden bg-[radial-gradient(ellipse_at_82%_18%,#9c3032_0,#5a1d1c_45%,var(--color-ge-ink)_85%)] text-white">
      <div className="ge-wrap grid items-center gap-12 py-14 md:py-[60px] lg:grid-cols-[minmax(0,1fr)_minmax(0,45%)] lg:gap-[60px]">
        <div>
          {block.eyebrow && (
            <p className="ge-rise m-0 inline-flex items-center gap-3 text-[12.5px] font-semibold uppercase tracking-[.16em] text-ge-gold-soft">
              <span className="h-px w-8 shrink-0 bg-ge-gold" />
              {block.eyebrow}
            </p>
          )}
          <h1 className="ge-disp ge-rise m-0 mt-6 text-[46px] font-semibold leading-none sm:text-[62px] xl:text-[80px]">
            <HeadingText goldClass="text-ge-gold" text={block.heading} />
          </h1>
          {block.text && (
            <div className="ge-rise mt-6 max-w-[540px] text-[17px] leading-[1.6] text-white/75 md:text-lg">
              <Paragraphs text={block.text} />
            </div>
          )}
          <ButtonRow arrow className="ge-rise mt-8" dark items={block.buttons} />

          {rows.length > 0 && (
            <ul className="m-0 mt-10 list-none border-t border-white/15 p-0">
              {rows.map((r) => (
                <li className="border-b border-white/10" key={r.slug}>
                  <Link
                    className="group grid grid-cols-[minmax(0,1fr)_64px] items-center gap-x-5 gap-y-2.5 py-3.5 text-white no-underline sm:grid-cols-[230px_1fr_52px]"
                    href={`/projects/${r.slug}`}
                  >
                    <span>
                      <span className="ge-disp block text-[16px] font-semibold group-hover:text-ge-gold-soft">
                        {r.title}
                      </span>
                      <span className="block text-[13px] text-white/60">{r.sub}</span>
                    </span>
                    <span className="order-3 col-span-2 block h-1.5 overflow-hidden rounded-full bg-white/15 sm:order-none sm:col-span-1">
                      <span
                        className={cn(
                          'block h-full rounded-full',
                          r.done ? 'bg-[#7ad0a0]' : 'bg-ge-gold',
                        )}
                        style={{ width: `${r.percent}%` }}
                      />
                    </span>
                    <span
                      className={cn(
                        'ge-disp text-right text-[15px] font-semibold',
                        r.done ? 'text-[#7ad0a0]' : 'text-ge-gold-soft',
                      )}
                    >
                      {r.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative h-[440px] sm:h-[560px] lg:h-[640px]">
          {/* floor ruler: one line per floor, gold = built */}
          {built > 0 && (
            <div className="absolute inset-y-[48px] left-0 z-[3] w-7 sm:w-10">
              <span className="absolute -top-6 left-0 text-[10px] font-extrabold uppercase tracking-[.06em] text-white/60 sm:tracking-[.14em]">
                Floors
              </span>
              <div aria-hidden="true" className="flex h-full flex-col gap-1 sm:gap-[5px]">
                {Array.from({ length: total }, (_, i) => (
                  <span
                    className={cn(
                      'flex-1 rounded-[4px]',
                      i >= total - built ? 'bg-ge-gold' : 'bg-white/15',
                    )}
                    key={i}
                  />
                ))}
              </div>
              <div
                className="absolute left-[calc(100%+14px)] -translate-y-1/2 whitespace-nowrap rounded-md bg-white px-3.5 py-2.5 text-[13px] font-bold text-ge-ink shadow-[0_14px_30px_rgba(0,0,0,.3)] before:absolute before:-left-[7px] before:top-1/2 before:-mt-[7px] before:border-y-[7px] before:border-r-[7px] before:border-y-transparent before:border-r-white before:content-['']"
                style={{ top: `${((total - built + 0.5) / total) * 100}%` }}
              >
                {floors ? `Floor ${built} cast` : `${featured?.percent || 0}% built`}
                {featured && (
                  <span className="mt-0.5 block font-semibold text-ge-muted">
                    {[updated, featured.project.title].filter(Boolean).join(' · ')}
                  </span>
                )}
              </div>
            </div>
          )}
          <div
            className={cn(
              'relative h-full overflow-hidden rounded-md bg-ge-navy',
              built > 0 && 'ml-11 sm:ml-16',
            )}
          >
            {img && (
              <Media
                fill
                imgClassName="ge-kb object-cover object-[35%_50%]"
                priority
                resource={img}
                size="(max-width: 1024px) 100vw, 560px"
              />
            )}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(43,22,20,.7))]" />
            {block.featuredLabel && (
              <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-[rgba(43,22,20,.78)] px-3.5 py-2 text-xs font-bold backdrop-blur-[6px]">
                <span className="h-2 w-2 rounded-full bg-[#7ad0a0] shadow-[0_0_0_4px_rgba(122,208,160,.25)]" />
                {block.featuredLabel}
              </span>
            )}
            {featured && (
              <div className="absolute inset-x-5 bottom-5 flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm font-bold">
                <span>{featured.project.location?.split(' · ')[0]}</span>
                {featured.project.plotHandover && (
                  <span className="text-ge-gold-soft">
                    Handover {featured.project.plotHandover}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
