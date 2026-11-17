import Link from 'next/link'
import React from 'react'

import type { Header, Project } from '@/payload-types'

import { telHref } from '@/utilities/linkHref'

import { propertyStrings as t } from './strings'

/**
 * Goldeneye: sticky card next to the content (design: STICKY ENQUIRY CARD).
 * The callback form comes later (forms/leads phase); for now: availability + Call / WhatsApp.
 */
export const EnquiryCard: React.FC<{
  project: Project
  contact: Header['contact']
  cta: Header['cta']
}> = ({ project, contact, cta }) => {
  const total = project.totalCount || 0
  const left = project.availableCount || 0
  const sold = total - left
  const phone = telHref(contact?.phone)
  const whatsapp = contact?.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}` : ''

  return (
    <aside
      aria-labelledby="eq-h"
      className="flex scroll-mt-24 flex-col gap-[18px] rounded-3xl border border-ge-line bg-white p-6 lg:sticky lg:top-24"
      id="enquire"
    >
      <div>
        <h2 className="ge-disp m-0 text-[26px] font-semibold" id="eq-h">
          {t.interested}
        </h2>
        <p className="m-0 mt-1.5 text-sm text-ge-muted">{t.interestedText}</p>
      </div>
      {total > 0 && (
        <div>
          <div aria-hidden="true" className="h-1.5 rounded-full bg-ge-paper-2">
            <div
              className="h-full rounded-full bg-ge-gold"
              style={{ width: `${Math.round((sold / total) * 100)}%` }}
            />
          </div>
          <p className="m-0 mt-2 text-[13px] tabular-nums text-ge-muted">
            {t.soldLeft(sold, total, left)}
          </p>
        </div>
      )}
      <div className="grid grid-cols-2 gap-2">
        {phone && (
          <a
            className="ge-btn grid h-12 place-items-center rounded-full border border-ge-line font-semibold text-ge-ink no-underline"
            href={phone}
          >
            {t.call}
          </a>
        )}
        {whatsapp && (
          <a
            className="ge-btn grid h-12 place-items-center rounded-full bg-ge-ok font-semibold text-white no-underline"
            href={whatsapp}
            rel="noopener noreferrer"
            target="_blank"
          >
            {t.whatsapp}
          </a>
        )}
      </div>
      {cta?.url && (
        <Link className="text-sm font-semibold text-ge-navy" href={cta.url}>
          {t.bookVisit}
        </Link>
      )}
    </aside>
  )
}
