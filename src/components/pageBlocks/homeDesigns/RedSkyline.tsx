import Link from 'next/link'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Media } from '@/components/Media'

import { Arrow, ButtonRow, linkProps } from '../buttons'
import { VideoPlay } from '../home/HomeClient'
import { HeadingText, Paragraphs, asMedia } from '../text'
import { DesignEmi, DesignQuotes } from './client'
import {
  CompareTable,
  type DesignProps,
  FLOORS,
  type LayoutBlock,
  NumberList,
  Numbers,
  PlayIcon,
  Questions,
  VisitForm,
  VisitPoints,
  blockOf,
  heroPhotos,
  masterPlanData,
  progressRows,
} from './shared'

/* Goldeneye: home design 2 — "Red skyline" (houses, towers and very large type). */

const RED = 'text-ge-red'
const STAIRS = [
  { bg: '#f6ddd2', fg: '#2b1614' },
  { bg: '#edbe73', fg: '#2b1614' },
  { bg: '#d6a257', fg: '#2b1614' },
  { bg: '#c23a3c', fg: '#fff' },
]

export const RedSkyline: React.FC<DesignProps> = ({ blocks }) => (
  <div className="hd hd-b">
    {blocks.map((block, i) => (
      <Section all={blocks} block={block} key={block.id || i} />
    ))}
  </div>
)

const Section: React.FC<{ block: LayoutBlock; all: LayoutBlock[] }> = async ({ block, all }) => {
  switch (block.blockType) {
    case 'geHomeHero':
      return (
        <section className="b-hero">
          <div className="ge-wrap">
            <div className="b-hero-text ge-rise">
              <h1>
                <HeadingText goldClass="text-[#edbe73]" text={block.heading} />
              </h1>
              <div>
                <div className="mb-7 max-w-[400px] text-[17px] md:text-[19px]">
                  <Paragraphs text={block.text} />
                </div>
                <ButtonRow arrow dark items={block.buttons} />
              </div>
            </div>
            <div className="b-skyline">
              {heroPhotos(block).map((p, i) => (
                <Link className="b-tower" href={p.url || '/projects'} key={i}>
                  <Media
                    fill
                    htmlElement={null}
                    imgClassName="object-cover"
                    priority
                    resource={p.image}
                    size="(max-width: 1100px) 33vw, 260px"
                  />
                  <span>
                    {p.label}
                    {p.note && <small>{p.note}</small>}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )

    // Shown inside "Who we are" (numbers) and "Amenities" (video)
    case 'geStats':
      return blockOf(all, 'geImageText') ? null : <RenderBlocks blocks={[block]} />
    case 'geVideo':
      return blockOf(all, 'geBento') ? null : <RenderBlocks blocks={[block]} />

    case 'geSteps':
      if (block.style === 'journey')
        return (
          <section className="ge-wrap hd-pad !pb-0">
            <h2 className="max-w-[620px]">
              <HeadingText goldClass={RED} text={block.heading} />
            </h2>
            <ol className="b-stairs">
              {(block.steps || []).map((s, i) => (
                <li
                  key={s.id || i}
                  style={{ background: STAIRS[i % 4].bg, color: STAIRS[i % 4].fg }}
                >
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )
      return (
        <section className="ge-wrap hd-pad hd-2 !items-start !pb-8 lg:grid-cols-[1fr_1.25fr]">
          <h2>
            <HeadingText goldClass={RED} text={block.heading} />
          </h2>
          <div>
            {(block.steps || []).map((s, i) => (
              <div className="b-check" key={s.id || i}>
                <h3>{s.title}</h3>
                <p className="hd-mut">{s.text}</p>
              </div>
            ))}
            {block.link?.label && block.link.url && (
              <Link className="hd-link mt-2" href={block.link.url}>
                {block.link.label.replace(/\s*→$/, '')} <Arrow />
              </Link>
            )}
          </div>
        </section>
      )

    case 'geSites':
      return (
        <section className="ge-wrap pt-16 md:pt-[90px]">
          <div className="b-head">
            <h2 className="max-w-[640px]">
              <HeadingText goldClass={RED} text={block.heading} />
            </h2>
            <div className="hd-mut max-w-[360px]">
              <Paragraphs text={block.text} />
            </div>
          </div>
          <div className="b-sites">
            {(block.items || []).map((s, i) => {
              const img = asMedia(s.image)
              const logo = asMedia(s.logo)
              return (
                <Link
                  className="b-site"
                  href={s.url}
                  key={s.id || i}
                  style={{ '--c': s.color || '#2b1614' } as React.CSSProperties}
                  {...linkProps(s.url)}
                >
                  {img && (
                    <Media
                      fill
                      htmlElement={null}
                      imgClassName="object-cover"
                      resource={img}
                      size="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw"
                    />
                  )}
                  {logo && (
                    <span className="b-site-logo">
                      <Media
                        htmlElement={null}
                        imgClassName="max-h-[54px] w-auto max-w-[150px] object-contain"
                        resource={logo}
                        size="200px"
                      />
                    </span>
                  )}
                  <span className="b-site-text">
                    <span className="b-site-name">{s.name}</span>
                    <span className="mb-3.5 mt-2 block text-base">{s.text}</span>
                    <span className="inline-flex items-center gap-2 font-semibold">
                      {s.buttonLabel || 'Visit website'} <Arrow />
                    </span>
                  </span>
                </Link>
              )
            })}
          </div>
        </section>
      )

    case 'geImageText': {
      const img = asMedia(block.image)
      return (
        <section className="bg-[#d6a257]">
          <div className="ge-wrap b-who">
            <div className="b-who-text">
              <h2>
                <HeadingText goldClass="" text={block.heading} />
              </h2>
              <div className="mb-8 mt-6 max-w-[540px] text-[17px] md:text-[19px]">
                <Paragraphs text={block.text} />
              </div>
              <Numbers className="mb-9" stats={blockOf(all, 'geStats')} />
              <ButtonRow
                arrow
                className="hd-ink"
                items={[{ label: block.link?.label, url: block.link?.url }]}
              />
            </div>
            {img && (
              <div className="hd-house relative h-[420px] md:h-[600px]">
                <Media
                  fill
                  imgClassName="object-cover"
                  resource={img}
                  size="(max-width: 1023px) 100vw, 560px"
                />
              </div>
            )}
          </div>
        </section>
      )
    }

    case 'geTracker': {
      const rows = await progressRows(block, blockOf(all, 'geHomeHero'))
      if (!rows.length) return null
      return (
        <section className="bg-ge-paper-2">
          <div className="ge-wrap pt-16 md:pt-[110px]">
            <div className="b-head">
              <h2 className="max-w-[700px]">
                <HeadingText goldClass={RED} text={block.heading} />
              </h2>
              {block.note && <p className="hd-mut max-w-[360px]">{block.note}</p>}
            </div>
            <div className="b-towers">
              {rows.map((r) => (
                <Link href={`/projects/${r.slug}`} key={r.slug}>
                  <span aria-hidden="true" className="b-floors">
                    {Array.from({ length: FLOORS }, (_, i) => (
                      <i className={i < r.built ? (r.done ? 'is-done' : 'is-built') : ''} key={i} />
                    ))}
                    <u className={r.done ? 'is-done' : ''} />
                  </span>
                  <span className="b-floors-text">
                    <span>
                      <b>{r.title}</b>
                      <small>{r.sub}</small>
                    </span>
                    <strong>{r.label}</strong>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )
    }

    case 'geMasterPlan': {
      const data = await masterPlanData(block)
      if (!data) return null
      return (
        <section className="ge-wrap hd-pad hd-2 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2>
              <HeadingText goldClass={RED} text={block.heading} />
            </h2>
            <div className="hd-mut mt-5 text-[17px] md:text-[19px]">
              <Paragraphs text={block.text} />
            </div>
            <NumberList className="mb-9 mt-7" items={data.numbers} />
            <ButtonRow
              arrow
              items={
                block.buttons?.length ? block.buttons : [{ label: 'Pick your plot', url: data.url }]
              }
            />
          </div>
          <div className="relative aspect-[1.2] w-full overflow-hidden">
            <Media
              fill
              imgClassName="object-cover"
              resource={data.image}
              size="(max-width: 1023px) 100vw, 55vw"
            />
          </div>
        </section>
      )
    }

    case 'geBento': {
      const tiles = block.tiles || []
      const video = blockOf(all, 'geVideo')
      const img = asMedia(video?.image) || asMedia(tiles.find((t) => asMedia(t.image))?.image)
      return (
        <section className="ge-wrap hd-pad hd-2 !items-end !pt-0 lg:grid-cols-[minmax(0,540px)_1fr]">
          {img && (
            <div className="hd-house b-flat">
              <Media
                fill
                imgClassName="object-cover object-[30%_50%]"
                resource={img}
                size="(max-width: 1023px) 100vw, 540px"
              />
              {video?.videoUrl ? (
                <VideoPlay title={video.heading || 'Video'} url={video.videoUrl} />
              ) : (
                video?.link?.url && (
                  <Link className="b-play" href={video.link.url}>
                    <i>
                      <PlayIcon size={40} />
                    </i>
                    {video.link.label}
                  </Link>
                )
              )}
            </div>
          )}
          <div>
            <h2>
              <HeadingText goldClass={RED} text={block.heading} />
            </h2>
            <ul className="b-list">
              {tiles.map((t, i) => (
                <li key={t.id || i}>{t.title}</li>
              ))}
            </ul>
          </div>
        </section>
      )
    }

    case 'geEmi':
      return (
        <section className="b-emi" id="emi">
          <div className="ge-wrap hd-pad hd-2 !items-end lg:grid-cols-[1fr_minmax(0,460px)]">
            <DesignEmi block={block} look="big" />
          </div>
        </section>
      )

    case 'geFeaturePanel': {
      const img = asMedia(block.image)
      return (
        <section className="b-nrb">
          <div className="b-nrb-photo">
            {img && (
              <Media
                fill
                imgClassName="object-cover object-[52%_40%]"
                resource={img}
                size="(max-width: 1023px) 100vw, 45vw"
              />
            )}
          </div>
          <div className="b-nrb-text">
            <h2>
              <HeadingText goldClass={RED} text={block.heading} />
            </h2>
            <div className="mb-9 mt-8 grid gap-x-9 gap-y-6 sm:grid-cols-2">
              {(block.features || []).map((f, i) => (
                <div key={f.id || i}>
                  <h3 className="mb-1 !text-[20px]">{f.title}</h3>
                  <p className="hd-mut text-base">{f.text}</p>
                </div>
              ))}
            </div>
            <ButtonRow arrow items={block.buttons} />
          </div>
        </section>
      )
    }

    case 'geCompare':
      return (
        <section className="ge-wrap hd-pad">
          <h2 className="mb-9 max-w-[800px] md:mb-12">
            <HeadingText goldClass={RED} text={block.heading} />
          </h2>
          <CompareTable block={block} />
        </section>
      )

    case 'geTestimonials': {
      const hero = blockOf(all, 'geHomeHero')
      return (
        <section className="bg-[#d6a257]">
          <div className="ge-wrap hd-pad hd-2 md:grid-cols-[1fr_300px]">
            <DesignQuotes
              heading={block.heading}
              items={(block.items || []).map((t, i) => ({
                id: t.id || String(i),
                quote: t.quote,
                name: t.name,
                meta: t.meta ?? null,
              }))}
              photo={
                asMedia((block.items || []).find((t) => asMedia(t.photo))?.photo) ||
                (hero ? heroPhotos(hero)[0]?.image : null)
              }
            />
          </div>
        </section>
      )
    }

    case 'geVisitForm':
      return (
        <section className="scroll-mt-6" id={block.anchor || 'visit'}>
          <div className="ge-wrap hd-pad hd-2 !items-start lg:grid-cols-[1fr_minmax(0,680px)]">
            <div>
              <h2 className="mb-9">
                <HeadingText goldClass={RED} text={block.heading} />
              </h2>
              <VisitPoints block={block} />
            </div>
            <VisitForm block={block} />
          </div>
        </section>
      )

    case 'geAccordion':
      return (
        <section className="ge-wrap hd-pad hd-2 !items-start !pt-0 lg:grid-cols-[1fr_minmax(0,680px)]">
          <h2>
            <HeadingText goldClass={RED} text={block.heading} />
          </h2>
          <Questions block={block} />
        </section>
      )

    case 'geCtaBand': {
      const hero = blockOf(all, 'geHomeHero')
      const photos = hero ? heroPhotos(hero).slice(-2) : []
      return (
        <section className="b-cta">
          <div className="ge-wrap">
            <div>
              <h2>
                <HeadingText goldClass="" text={block.heading} />
              </h2>
              <ButtonRow arrow className="mt-8" dark items={block.links} />
            </div>
            <div aria-hidden="true" className="b-cta-houses">
              {photos.map((p, i) => (
                <div className="hd-house relative" key={i}>
                  <Media fill imgClassName="object-cover" resource={p.image} size="230px" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )
    }

    // Every other section keeps its normal look
    default:
      return <RenderBlocks blocks={[block]} />
  }
}
