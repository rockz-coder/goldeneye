'use client'

import React, { useState } from 'react'

import type { Header as HeaderType } from '@/payload-types'

import Link from 'next/link'
import { linkHref } from '@/utilities/linkHref'
import { cn } from '@/utilities/ui'
import { ChevronIcon } from '../icons'

type Props = {
  data: HeaderType
  pathname: string
  projectsOpen: boolean
  onToggleProjects: () => void
}

const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : !!href && pathname.startsWith(href)

/** Goldeneye: desktop menu. Items come from Header → Navigation in the admin. */
export const HeaderNav: React.FC<Props> = ({ data, pathname, projectsOpen, onToggleProjects }) => {
  const navItems = data?.navItems || []
  // Submenu opened with the small arrow (mouse users just point at the item)
  const [openSub, setOpenSub] = useState<string | null>(null)

  return (
    <nav
      aria-label="Primary"
      className="hidden items-center gap-[34px] text-[15px] font-medium min-[1101px]:flex"
    >
      {navItems.map(({ link, opensProjectsMenu, children, id }, i) => {
        const href = linkHref(link)
        const active = isActive(pathname, href)

        if (opensProjectsMenu) {
          return (
            <button
              aria-controls="ge-projects-menu"
              aria-expanded={projectsOpen}
              className="ge-navlink inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 font-medium"
              data-active={active || projectsOpen}
              key={id || i}
              onClick={onToggleProjects}
              type="button"
            >
              {link.label}
              <ChevronIcon
                className={cn('transition-transform duration-300', projectsOpen && 'rotate-180')}
              />
            </button>
          )
        }

        if (!href) return null

        if (children?.length) {
          const key = `${pathname}-${id || i}`
          const open = openSub === key
          return (
            <div
              className="group relative inline-flex items-center gap-1.5"
              key={id || i}
              onKeyDown={(e) => e.key === 'Escape' && setOpenSub(null)}
              onMouseLeave={() => setOpenSub(null)}
            >
              <Link
                className="ge-navlink"
                data-active={active || children.some((c) => c.url === pathname)}
                href={href}
              >
                {link.label}
              </Link>
              <button
                aria-expanded={open}
                aria-label={`${link.label} submenu`}
                className="cursor-pointer border-0 bg-transparent p-1 pl-0"
                onClick={() => setOpenSub(open ? null : key)}
                type="button"
              >
                <ChevronIcon
                  className={cn(
                    'transition-transform duration-300 group-hover:rotate-180',
                    open && 'rotate-180',
                  )}
                />
              </button>
              <div
                className={cn(
                  'absolute -left-5 top-full pt-4 transition-opacity duration-200',
                  open
                    ? 'visible opacity-100'
                    : 'invisible opacity-0 group-hover:visible group-hover:opacity-100',
                )}
              >
                <ul className="m-0 min-w-[200px] list-none border-t-[3px] border-ge-red bg-white p-2 text-ge-ink shadow-[0_24px_50px_-24px_rgba(43,22,20,.5)]">
                  {children.map((c, j) => (
                    <li key={c.id || j}>
                      <Link
                        aria-current={c.url === pathname ? 'page' : undefined}
                        className={cn(
                          'block whitespace-nowrap px-4 py-2.5 no-underline transition-colors hover:bg-ge-paper-2',
                          c.url === pathname && 'font-semibold text-ge-red-deep',
                        )}
                        href={c.url}
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        }

        return (
          <Link
            className="ge-navlink"
            data-active={active}
            href={href}
            key={id || i}
            {...(link.newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
          >
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
