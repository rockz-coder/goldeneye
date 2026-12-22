import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import type { Footer as FooterType } from '@/payload-types'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'
import { GclMark, GoldeneyeLogo } from '@/components/GoldeneyeLogo'
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from '@/Header/icons'
import { linkHref, telHref } from '@/utilities/linkHref'
import { cn } from '@/utilities/ui'

type Platform = NonNullable<FooterType['social']>[number]['platform']

const socialIcons: Record<Platform, React.FC<{ className?: string }>> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  youtube: YouTubeIcon,
  linkedin: LinkedInIcon,
}

const socialNames: Record<Platform, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  youtube: 'YouTube',
  linkedin: 'LinkedIn',
}

/**
 * Goldeneye footer: red with the large white logo mark. On a page with the home design
 * "Red skyline" it turns light with a very large word (colours in home-designs.css).
 * Content: Admin → Globals → Footer.
 */
export async function Footer() {
  const footerData = await getCachedGlobal('footer', 1)()

  const { newsletter, about, social, columns, headOffice, copyright, wordmark } = footerData || {}
  const navItems = footerData?.navItems || []

  return (
    <footer className="ge-foot relative mt-auto overflow-hidden font-body">
      <GclMark
        className="ge-foot-mark pointer-events-none absolute -bottom-16 -right-16 h-[420px] w-auto opacity-[.09] md:h-[620px]"
        gold="#fff"
        red="#fff"
      />
      <div className="ge-wrap relative pt-16 md:pt-[72px]">
        {/* ---------- Newsletter ---------- */}
        {newsletter?.enabled !== false && (
          <div className="ge-foot-news flex flex-wrap items-center justify-between gap-x-14 gap-y-7 pb-12 md:pb-14">
            {newsletter?.heading && (
              <p className="ge-disp m-0 max-w-[560px] text-[24px] font-bold leading-[1.2] md:text-[30px]">
                {newsletter.heading}
              </p>
            )}
            {/* The form is not connected yet (newsletter service comes later). */}
            <form
              aria-label="Newsletter"
              className="flex w-full max-w-[520px] bg-white p-1.5 text-ge-ink"
            >
              <label className="sr-only" htmlFor="ge-nl-email">
                Email address
              </label>
              <input
                className="h-[52px] min-w-0 flex-1 border-0 bg-transparent px-4 text-base placeholder:text-[#7a625d]"
                id="ge-nl-email"
                placeholder={newsletter?.placeholder || ''}
                type="email"
              />
              <button
                className="ge-foot-btn ge-btn h-[52px] border-0 px-5 font-semibold text-white sm:px-7"
                type="button"
              >
                {newsletter?.buttonLabel || 'Subscribe'}
              </button>
            </form>
          </div>
        )}

        {/* ---------- Logo, short text, social ---------- */}
        <div className="flex flex-wrap items-center justify-between gap-x-14 gap-y-6 pt-11">
          <Link aria-label="Goldeneye Consortium LTD., home" className="no-underline" href="/">
            <GoldeneyeLogo className="ge-foot-logo" mono />
          </Link>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {about && <p className="m-0 max-w-[440px] text-[15px] leading-[1.55]">{about}</p>}
            {social && social.length > 0 && (
              <div className="flex gap-2">
                {social.map((item, i) => {
                  const Icon = socialIcons[item.platform]
                  return (
                    <a
                      aria-label={socialNames[item.platform]}
                      className="ge-foot-social grid h-11 w-11 place-items-center border transition-colors"
                      href={item.url}
                      key={item.id || i}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Icon />
                    </a>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* ---------- Columns ---------- */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 text-[15.5px] md:grid-cols-3 lg:flex lg:justify-between lg:gap-8 lg:pb-16">
          {(columns || []).map((column, i) => (
            <nav aria-label={column.title} className="flex flex-col gap-2.5" key={column.id || i}>
              <p className="m-0 mb-1.5 text-[17px] font-semibold">{column.title}</p>
              {(column.links || []).map((item, j) => {
                const href = linkHref(item.link)
                if (!href) return null
                return (
                  <Link
                    className={cn(
                      'no-underline underline-offset-4 hover:underline',
                      item.highlight && 'font-semibold',
                    )}
                    href={href}
                    key={item.id || j}
                    {...(item.link.newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
                  >
                    {item.link.label}
                  </Link>
                )
              })}
            </nav>
          ))}

          {headOffice && (
            <div className="col-span-2 flex flex-col gap-2.5 md:col-span-1">
              {headOffice.title && (
                <p className="m-0 mb-1.5 text-[17px] font-semibold">{headOffice.title}</p>
              )}
              {headOffice.address && (
                <p className="m-0 whitespace-pre-line leading-[1.6]">{headOffice.address}</p>
              )}
              {headOffice.phone && (
                <a className="no-underline hover:underline" href={telHref(headOffice.phone)}>
                  {headOffice.phone}
                </a>
              )}
              {headOffice.email && (
                <a className="no-underline hover:underline" href={`mailto:${headOffice.email}`}>
                  {headOffice.email}
                </a>
              )}
              {headOffice.hours && <p className="m-0">{headOffice.hours}</p>}
            </div>
          )}
        </div>
      </div>

      {/* ---------- Very large word (only with the "Red skyline" home design) ---------- */}
      {wordmark && (
        <p aria-hidden="true" className="ge-foot-word">
          {wordmark}
        </p>
      )}

      {/* ---------- Bottom bar ---------- */}
      <div className="ge-foot-bar relative">
        <div className="ge-wrap flex flex-wrap items-center justify-between gap-3 py-5 text-[14px]">
          {copyright && <p className="m-0">{copyright}</p>}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {navItems.map(({ link }, i) => (
              <CMSLink className="no-underline hover:underline" key={i} {...link} />
            ))}
            {/* Template's light/dark theme switch (kept from the default template) */}
            <ThemeSelector />
          </div>
        </div>
      </div>
    </footer>
  )
}
