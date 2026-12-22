import Link from 'next/link'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Media } from '@/components/Media'

import { Arrow, ButtonRow, linkProps } from '../buttons'
import { VideoPlay } from '../home/HomeClient'
import { HeadingText, Paragraphs, asMedia } from '../text'
import { DesignEmi, DesignQuotes } from './client'
import {
  Chevron,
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

/* Goldeneye: home design 1 — "Logo window" (45° cuts and arrows from the logo). */

const RED = 'text-ge-red'
const STEP_COLORS = ['#a92b2e', '#c23a3c', '#d8984b', '#edbe73']

export const LogoWindow: React.FC<DesignProps> = ({ blocks }) => (
  <div className="hd hd-a">
    {blocks.map((block, i) => (
      <Section all={blocks} block={block} key={block.id || i} />
    ))}
  </div>
)

const Section: React.FC<{ block: LayoutBlock; all: LayoutBlock[] }> = async ({ block, all }) => {
  switch (block.blockType) {
    case 'geHomeHero': {
      const [one, two] = heroPhotos(block)
      return (
        <section className="a-hero">
          <div className="ge-wrap">
            <div className="a-hero-text ge-rise">
              <h1>
                <HeadingText goldClass={RED} text={block.heading} />
              </h1>
              <div className="hd-mut mb-8 mt-6 max-w-[450px] text-[17px] md:text-[19px]">
                <Paragraphs text={block.text} />
              </div>
              <ButtonRow arrow items={block.buttons} />
            </div>
            <Numbers stats={blockOf(all, 'geStats')} />
          </div>
          {/* The logo as a window: red arrow = first photo, gold arrow = second photo */}
          <div className="a-window">
            {one && (
              <div className="a-win-1">
                <Media
                  fill
                  imgClassName="object-cover"
                  priority
                  resource={one.image}
                  size="(max-width: 900px) 100vw, 60vw"
                />
              </div>
            )}
            <div className="a-win-red" />
            {(two || one) && (
              <div className="a-win-2">
                <Media
                  fill
                  imgClassName="object-cover"
                  priority
                  resource={(two || one).image}
                  size="(max-width: 900px) 70vw, 40vw"
                />
              </div>
            )}
          </div>
        </section>
      )
    }

    // The numbers are shown inside the hero
    case 'geStats':
      return null

    case 'geSteps':
      if (block.style === 'journey')
        return (
          <section className="ge-wrap hd-pad">
            <h2>
              <HeadingText goldClass={RED} text={block.heading} />
            </h2>
            <ol className="a-steps">
              {(block.steps || []).map((s, i) => (
                <li
                  key={s.id || i}
                  style={{
                    background: STEP_COLORS[i % 4],
                    color: i % 4 < 2 ? '#fff' : '#2b1614',
                  }}
                >
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )
      return (
        <section className="bg-ge-paper-soft">
          <div className="ge-wrap hd-pad">
            <h2 className="max-w-[760px]">
              <HeadingText goldClass={RED} text={block.heading} />
            </h2>
            <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
              {(block.steps || []).map((s, i) => (
                <div key={s.id || i}>
                  <Chevron color={i % 2 ? '#c49043' : '#c23a3c'} />
                  <h3 className="mb-2 mt-5">{s.title}</h3>
                  <p className="hd-mut">{s.text}</p>
                </div>
              ))}
            </div>
            {block.link?.label && block.link.url && (
              <Link className="hd-link mt-9" href={block.link.url}>
                {block.link.label.replace(/\s*→$/, '')} <Arrow />
              </Link>
            )}
          </div>
        </section>
      )

    case 'geSites':
      return (
        <section className="ge-wrap hd-pad">
          <h2>
            <HeadingText goldClass={RED} text={block.heading} />
          </h2>
          <div className="mt-9 grid gap-5 md:mt-[52px] lg:grid-cols-2 lg:gap-7">
            {(block.items || []).map((s, i) => {
              const img = asMedia(s.image)
              const logo = asMedia(s.logo)
              return (
                <Link className="a-site" href={s.url} key={s.id || i} {...linkProps(s.url)}>
                  <span className="a-site-photo">
                    {img && (
                      <Media
                        fill
                        htmlElement={null}
                        imgClassName="object-cover"
                        resource={img}
                        size="(max-width: 700px) 100vw, 300px"
                      />
                    )}
                  </span>
                  <span className="a-site-text">
                    {logo?.url && (
                      <span className="mb-auto block">
                        <Media
                          htmlElement={null}
                          imgClassName="h-[50px] w-auto object-contain object-left"
                          resource={logo}
                          size="200px"
                        />
                      </span>
                    )}
                    <span className="a-site-name">{s.name}</span>
                    <span className="hd-mut mb-3 mt-1.5 text-base">{s.text}</span>
                    <span className="hd-link">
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
        <section className="a-who">
          <div className="a-who-photo">
            <i />
            <div>
              {img && (
                <Media
                  fill
                  imgClassName="object-cover"
                  resource={img}
                  size="(max-width: 900px) 100vw, 56vw"
                />
              )}
            </div>
          </div>
          <div className="a-who-text">
            <h2>
              <HeadingText goldClass="" text={block.heading} />
            </h2>
            <div className="mb-7 mt-5">
              <Paragraphs text={block.text} />
            </div>
            <ButtonRow
              arrow
              className="hd-ink"
              items={[{ label: block.link?.label, url: block.link?.url }]}
            />
          </div>
        </section>
      )
    }

    case 'geTracker': {
      const rows = await progressRows(block, blockOf(all, 'geHomeHero'))
      if (!rows.length) return null
      return (
        <section className="ge-wrap hd-pad hd-2 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2>
              <HeadingText goldClass={RED} text={block.heading} />
            </h2>
            {block.note && (
              <p className="hd-mut mb-8 mt-5 text-[17px] md:text-[19px]">{block.note}</p>
            )}
            <ButtonRow
              arrow
              items={[
                {
                  label: 'See construction updates',
                  url: `/projects/${(rows.find((r) => !r.done && r.built > 0) || rows[0]).slug}#progress`,
                },
              ]}
            />
          </div>
          <div>
            {rows.map((r) => (
              <Link className="a-progress" href={`/projects/${r.slug}`} key={r.slug}>
                <span className="a-progress-head">
                  <b>{r.title}</b>
                  <span>{r.label}</span>
                </span>
                <span aria-hidden="true" className="a-floors">
                  {Array.from({ length: FLOORS }, (_, i) => (
                    <i className={i < r.built ? (r.done ? 'is-done' : 'is-built') : ''} key={i} />
                  ))}
                </span>
                <span className="hd-mut">{r.sub}</span>
              </Link>
            ))}
          </div>
        </section>
      )
    }

    case 'geVideo': {
      const img = asMedia(block.image)
      return (
        <section className="a-tour">
          {img && (
            <Media fill imgClassName="object-cover object-[50%_60%]" resource={img} size="100vw" />
          )}
          <span aria-hidden="true" className="a-tour-shade" />
          {block.videoUrl ? (
            <VideoPlay title={block.heading || 'Video'} url={block.videoUrl} />
          ) : (
            block.link?.url && (
              <Link
                aria-label={block.link.label || 'Open the virtual tour'}
                className="a-play"
                href={block.link.url}
              >
                <PlayIcon />
              </Link>
            )
          )}
          <div className="ge-wrap relative w-full">
            <h2 className="max-w-[720px]">
              <HeadingText goldClass="text-[#f3cf92]" text={block.heading} />
            </h2>
            {block.link?.label && block.link.url && (
              <Link
                className="mt-5 inline-flex items-center gap-2 font-semibold"
                href={block.link.url}
              >
                {block.link.label} <Arrow />
              </Link>
            )}
          </div>
        </section>
      )
    }

    case 'geMasterPlan': {
      const data = await masterPlanData(block)
      if (!data) return null
      return (
        <section className="ge-wrap hd-pad hd-2 lg:grid-cols-[1.15fr_1fr]">
          <div className="a-cut relative aspect-[1.2] w-full">
            <Media
              fill
              imgClassName="object-cover"
              resource={data.image}
              size="(max-width: 1023px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2>
              <HeadingText goldClass={RED} text={block.heading} />
            </h2>
            <div className="hd-mut mt-5">
              <Paragraphs text={block.text} />
            </div>
            <NumberList className="is-red mb-8 mt-7" items={data.numbers} />
            <ButtonRow
              arrow
              items={
                block.buttons?.length ? block.buttons : [{ label: 'Pick your plot', url: data.url }]
              }
            />
          </div>
        </section>
      )
    }

    case 'geBento': {
      const tiles = block.tiles || []
      const img = asMedia(tiles.find((t) => asMedia(t.image))?.image)
      return (
        <section className="ge-wrap hd-pad hd-2 !pt-2 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <h2>
              <HeadingText goldClass={RED} text={block.heading} />
            </h2>
            <ul className="a-list">
              {tiles.map((t, i) => (
                <li key={t.id || i}>
                  <Chevron color="#c49043" size={14} />
                  {t.title}
                </li>
              ))}
            </ul>
          </div>
          {img && (
            <div className="a-cut is-flipped relative aspect-[1.35] w-full">
              <Media
                fill
                imgClassName="object-cover object-[50%_60%]"
                resource={img}
                size="(max-width: 1023px) 100vw, 50vw"
              />
            </div>
          )}
        </section>
      )
    }

    case 'geEmi':
      return (
        <section className="bg-ge-paper-soft" id="emi">
          <div className="ge-wrap hd-pad hd-2 lg:grid-cols-[1fr_minmax(0,540px)]">
            <DesignEmi block={block} look="panel" />
          </div>
        </section>
      )

    case 'geFeaturePanel': {
      const img = asMedia(block.image)
      return (
        <section className="a-nrb">
          <div className="ge-wrap">
            <div className="a-nrb-text">
              <h2>
                <HeadingText goldClass={RED} text={block.heading} />
              </h2>
              <div className="mb-8 mt-7 grid gap-x-9 gap-y-5 sm:grid-cols-2">
                {(block.features || []).map((f, i) => (
                  <div key={f.id || i}>
                    <h3 className="!text-[19px]">{f.title}</h3>
                    <p className="hd-mut text-base">{f.text}</p>
                  </div>
                ))}
              </div>
              <ButtonRow arrow items={block.buttons} />
            </div>
          </div>
          {img && (
            <div className="a-nrb-photo">
              <Media
                fill
                imgClassName="object-cover object-[52%_40%]"
                resource={img}
                size="(max-width: 1023px) 100vw, 50vw"
              />
            </div>
          )}
        </section>
      )
    }

    case 'geCompare':
      return (
        <section className="ge-wrap hd-pad hd-2 !items-start lg:grid-cols-[minmax(0,400px)_1fr]">
          <div>
            <h2>
              <HeadingText goldClass={RED} text={block.heading} />
            </h2>
            <div className="hd-mut mt-5">
              <Paragraphs text={block.text} />
            </div>
          </div>
          <CompareTable block={block} />
        </section>
      )

    case 'geTestimonials':
      return (
        <section className="bg-ge-paper-soft">
          <div className="ge-wrap hd-pad">
            <DesignQuotes
              heading={block.heading}
              items={(block.items || []).map((t, i) => ({
                id: t.id || String(i),
                quote: t.quote,
                name: t.name,
                meta: t.meta ?? null,
              }))}
              mark={
                <div className="mb-6 flex">
                  <Chevron color="#d34849" size={52} />
                  <Chevron color="#c49043" size={52} />
                </div>
              }
            />
          </div>
        </section>
      )

    case 'geVisitForm':
      return (
        <section className="a-visit scroll-mt-6" id={block.anchor || 'visit'}>
          <div className="a-visit-left">
            <h2>
              <HeadingText goldClass="" text={block.heading} />
            </h2>
            <VisitPoints block={block} />
          </div>
          <div className="a-visit-form">
            <VisitForm block={block} />
          </div>
        </section>
      )

    case 'geAccordion':
      return (
        <section className="border-t border-ge-line">
          <div className="ge-wrap hd-pad hd-2 !items-start lg:grid-cols-[minmax(0,400px)_1fr]">
            <h2>
              <HeadingText goldClass={RED} text={block.heading} />
            </h2>
            <Questions block={block} />
          </div>
        </section>
      )

    // Every other section keeps its normal look
    default:
      return <RenderBlocks blocks={[block]} />
  }
}
