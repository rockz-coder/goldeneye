import React from 'react'

import { Media } from '@/components/Media'
import type { GeSitesBlock } from '@/payload-types'

import { linkProps } from '../buttons'
import { Eyebrow, HeadingText, Paragraphs, asMedia, h2Big } from '../text'

/*
 * Goldeneye: "Our other websites". One tall photo panel per website. On large screens the
 * panel under the mouse (or keyboard focus) opens wider; the first one is open at the start.
 * Phones and tablets show every panel open. No JavaScript: the movement is in globals.css (.ge-site).
 */

const OutArrow = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="18"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2.2"
    viewBox="0 0 24 24"
    width="18"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export const SitesBlock: React.FC<GeSitesBlock> = ({ eyebrow, heading, text, items }) => {
  const sites = (items || []).filter((s) => s.name && s.url)
  if (!sites.length) return null
  return (
    <section className="bg-ge-paper py-16 md:py-[110px]">
      <div className="ge-wrap">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 md:mb-12">
          <div>
            <Eyebrow text={eyebrow} />
            <h2 className={h2Big}>
              <HeadingText text={heading} />
            </h2>
          </div>
          {text && (
            <div className="max-w-[400px] text-[17px] leading-[1.6] text-ge-muted">
              <Paragraphs text={text} />
            </div>
          )}
        </div>
        <ul className="ge-sites m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:flex xl:h-[560px]">
          {sites.map((site, i) => {
            const image = asMedia(site.image)
            const logo = asMedia(site.logo)
            const label = site.buttonLabel || 'Visit website'
            return (
              <li className="ge-site min-w-0" key={site.id || i}>
                <a
                  className="relative flex h-full min-h-[440px] flex-col justify-between overflow-hidden rounded-[22px] p-5 text-white no-underline outline-offset-4 focus-visible:outline-2 focus-visible:outline-ge-gold"
                  href={site.url}
                  style={{ '--site': site.color || '#07303b' } as React.CSSProperties}
                  {...linkProps(site.url)}
                >
                  <span className="absolute inset-0 bg-(--site)">
                    {image && (
                      <Media
                        fill
                        htmlElement="span"
                        imgClassName="ge-site-img object-cover"
                        resource={image}
                        size="(min-width: 1280px) 640px, (min-width: 640px) 50vw, 100vw"
                      />
                    )}
                    <span className="ge-site-tint absolute inset-0" />
                  </span>
                  <span className="relative flex h-[76px] w-[176px] max-w-full items-center justify-center self-start rounded-[14px] bg-white px-4 py-2.5">
                    {logo?.url ? (
                      <Media
                        htmlElement={null}
                        imgClassName="block max-h-[56px] w-auto max-w-full object-contain"
                        resource={logo}
                        size="352px"
                      />
                    ) : (
                      <span className="ge-disp text-lg font-semibold text-ge-ink">{site.name}</span>
                    )}
                  </span>
                  <span className="relative block">
                    {site.kind && (
                      <span className="block text-sm font-semibold text-white/85">{site.kind}</span>
                    )}
                    <span className="ge-disp mt-1.5 block text-[28px] font-semibold leading-[1.08] xl:text-[27px] 2xl:text-[30px]">
                      {site.name}
                    </span>
                    <span className="ge-site-more">
                      <span className="block overflow-hidden">
                        {site.text && (
                          <span className="block pt-3 text-base leading-[1.55] text-white/90 xl:w-[420px]">
                            {site.text}
                          </span>
                        )}
                        <span className="mt-5 inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-white px-5 font-semibold text-ge-ink">
                          {label}
                          <OutArrow />
                        </span>
                      </span>
                    </span>
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
