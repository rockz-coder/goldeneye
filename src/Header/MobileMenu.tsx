'use client'

import Link from 'next/link'
import React, { useEffect } from 'react'

import type { Header } from '@/payload-types'

import { GoldeneyeLogo } from '@/components/GoldeneyeLogo'
import { linkHref } from '@/utilities/linkHref'

type Props = {
  navItems: Header['navItems']
  cta: Header['cta']
  phoneHref: string
  whatsappHref: string
  projectsHref: string
  onClose: () => void
}

/** Goldeneye: full-screen menu for tablets and phones. */
export const MobileMenu: React.FC<Props> = ({
  navItems,
  cta,
  phoneHref,
  whatsappHref,
  projectsHref,
  onClose,
}) => {
  // Lock page scroll and allow closing with Escape while the menu is open
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div
      aria-label="Menu"
      aria-modal="true"
      className="fixed inset-0 z-100 flex flex-col overflow-auto bg-ge-red-deep px-6 pb-8 pt-5 text-ge-paper"
      role="dialog"
    >
      <div className="flex items-center justify-between">
        <GoldeneyeLogo mono />
        <button
          aria-label="Close menu"
          className="h-11 w-11 cursor-pointer rounded border border-white/40 bg-transparent text-[22px] text-ge-paper"
          onClick={onClose}
          type="button"
        >
          ×
        </button>
      </div>

      <nav aria-label="Mobile" className="mt-10 flex flex-col gap-1.5">
        {(navItems || []).map(({ link, opensProjectsMenu, children, id }, i) => {
          const href = opensProjectsMenu ? projectsHref || linkHref(link) : linkHref(link)
          if (!href) return null
          return (
            <div key={id || i}>
              <Link
                className="ge-disp text-[38px] font-semibold leading-tight no-underline"
                href={href}
                onClick={onClose}
              >
                {link.label}
              </Link>
              {children && children.length > 0 && (
                <div className="mb-2 mt-1 flex flex-wrap gap-x-6 text-[17px] text-white/80">
                  {children.map((c, j) => (
                    <Link
                      className="py-1.5 no-underline"
                      href={c.url}
                      key={c.id || j}
                      onClick={onClose}
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      <div className="mt-auto grid grid-cols-2 gap-2.5 pt-8">
        {phoneHref && (
          <a
            className="grid h-[52px] place-items-center rounded border border-white/50 font-semibold no-underline"
            href={phoneHref}
          >
            Call
          </a>
        )}
        {whatsappHref && (
          <a
            className="grid h-[52px] place-items-center rounded bg-ge-ok font-semibold no-underline"
            href={whatsappHref}
            rel="noopener noreferrer"
            target="_blank"
          >
            WhatsApp
          </a>
        )}
        {cta?.label && cta?.url && (
          <Link
            className="col-span-full grid h-[52px] place-items-center rounded bg-ge-gold font-bold text-ge-ink no-underline"
            href={cta.url}
            onClick={onClose}
          >
            {cta.label}
          </Link>
        )}
      </div>
    </div>
  )
}
