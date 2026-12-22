import React from 'react'

import { getListingCards } from '@/lib/property/listingData'
import type {
  Form,
  GeAccordionBlock,
  GeCompareBlock,
  GeHomeHeroBlock,
  GeMasterPlanBlock,
  GeStatsBlock,
  GeTrackerBlock,
  GeVisitFormBlock,
  Media as MediaType,
  Page,
  Project,
} from '@/payload-types'

import { getPropertyTitles, sectionOf, toFormFields } from '../home/HomeBlocks'
import { LeadForm } from '../LeadForm'
import { Paragraphs, asMedia } from '../text'

/* Goldeneye: data and small parts shared by the two home designs. */

export type LayoutBlock = Page['layout'][number]
export type DesignProps = { blocks: LayoutBlock[] }

export const blockOf = <T extends LayoutBlock['blockType']>(blocks: LayoutBlock[], type: T) =>
  blocks.find((b) => b.blockType === type) as Extract<LayoutBlock, { blockType: T }> | undefined

const slugOf = (value: unknown): string | null =>
  value && typeof value === 'object' && 'slug' in value ? ((value as Project).slug ?? null) : null

/* ---------- Photos of the hero ---------- */

export type HeroPhoto = {
  image: MediaType
  label: string | null
  note: string | null
  url: string | null
}

export const heroPhotos = (hero: GeHomeHeroBlock): HeroPhoto[] => {
  const list = (hero.photos || []).flatMap((p) => {
    const image = asMedia(p.image)
    return image
      ? [{ image, label: p.label ?? null, note: p.note ?? null, url: p.url ?? null }]
      : []
  })
  const main = asMedia(hero.image)
  return list.length || !main ? list : [{ image: main, label: null, note: null, url: null }]
}

/* ---------- Numbers ---------- */

export const Numbers: React.FC<{ stats?: GeStatsBlock | null; className?: string }> = ({
  stats,
  className,
}) => {
  const items = (stats?.items || []).slice(0, 3)
  if (!items.length) return null
  return (
    <NumberList
      className={className}
      items={items.map((s) => [`${s.value}${s.suffix || ''}`, s.label])}
    />
  )
}

export const NumberList: React.FC<{ items: [string, string][]; className?: string }> = ({
  items,
  className,
}) => (
  <dl className={`hd-nums ${className || ''}`}>
    {items.map(([value, label]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
)

/* ---------- Building progress ---------- */

export const FLOORS = 18

export type ProgressRow = {
  slug: string
  title: string
  sub: string
  /** Built floors out of FLOORS */
  built: number
  label: string
  done: boolean
}

/** Up to 3 projects of the "Construction tracker" section. */
export const progressRows = async (
  block: GeTrackerBlock,
  hero?: GeHomeHeroBlock,
): Promise<ProgressRow[]> => {
  const cards = await getListingCards()
  const rows: ProgressRow[] = []
  for (const value of (block.properties || []).slice(0, 3)) {
    const slug = slugOf(value)
    const card = cards.find((c) => c.slug === slug)
    if (!slug || !card) continue
    const section = (await sectionOf(slug, 'constructionProgress'))?.section as
      { overallPercent?: number } | null | undefined
    const done = card.status === 'ready'
    const soon = card.status === 'upcoming'
    const percent = done
      ? 100
      : soon
        ? 0
        : Math.min(100, Math.round(Number(section?.overallPercent) || 0))
    // "Floor 11 of 18" typed in the hero's "Now building" card is more exact than the percent
    const floors =
      !done && !soon && slugOf(hero?.featured) === slug
        ? hero?.featuredNote?.match(/floor\s+(\d+)\s+of\s+(\d+)/i)
        : null
    rows.push({
      slug,
      title: card.title,
      sub: [
        card.location?.split(/ · |, /)[0],
        done
          ? 'ready to move in'
          : soon
            ? 'launching soon'
            : card.handoverYear
              ? `handover ${card.handoverYear}`
              : null,
      ]
        .filter(Boolean)
        .join(', '),
      built: Math.round((floors ? Number(floors[1]) / Number(floors[2]) : percent / 100) * FLOORS),
      label: done ? 'Done' : soon ? 'Soon' : `${percent}%`,
      done,
    })
  }
  return rows
}

/* ---------- Master plan ---------- */

export const masterPlanData = async (block: GeMasterPlanBlock) => {
  const slug = slugOf(block.property)
  const found = await sectionOf(slug, 'masterPlan')
  const image = asMedia((found?.section as { image?: unknown } | null | undefined)?.image)
  if (!found || !image) return null
  const numbers: [string, string][] = [
    [String(found.project.totalCount ?? 0), 'plots'],
    [String(found.project.availableCount ?? 0), 'available'],
  ]
  if (block.extraLabel && block.extraValue)
    numbers.push([block.extraValue, block.extraLabel.toLowerCase()])
  return { image, numbers, url: `/projects/${slug}#plots` }
}

/* ---------- Comparison table (rows become small cards on phones) ---------- */

export const CompareTable: React.FC<{ block: GeCompareBlock }> = ({ block }) => (
  <table className="hd-table">
    <thead>
      <tr>
        <th aria-label="Topic" scope="col" />
        <th scope="col">{block.colA}</th>
        <th scope="col">{block.colB}</th>
      </tr>
    </thead>
    <tbody>
      {(block.rows || []).map((r, i) => (
        <tr key={r.id || i}>
          <th scope="row">{r.label}</th>
          <td data-label={block.colA}>{r.a}</td>
          <td data-label={block.colB}>{r.b}</td>
        </tr>
      ))}
    </tbody>
  </table>
)

/* ---------- Visit form ---------- */

export const VisitForm: React.FC<{ block: GeVisitFormBlock }> = async ({ block }) => {
  const form = block.form && typeof block.form === 'object' ? (block.form as Form) : null
  const fields = form ? toFormFields(form) : []
  const properties = fields.some((f) => f.name === 'property') ? await getPropertyTitles() : []
  return (
    <LeadForm
      fields={fields}
      formId={form?.id ?? null}
      properties={properties}
      submitLabel={block.submitLabel}
      successText={block.successText}
      successTitle={block.successTitle}
    />
  )
}

export const VisitPoints: React.FC<{ block: GeVisitFormBlock }> = ({ block }) => (
  <>
    <ul className="hd-points">
      {(block.points || []).map((p, i) => (
        <li key={p.id || i}>
          <strong>{p.title}</strong>
          {p.text && <span>{p.text}</span>}
        </li>
      ))}
    </ul>
    {block.phone && (
      <p className="hd-call">
        {block.phoneLabel} <a href={`tel:${block.phone.replace(/[^\d+]/g, '')}`}>{block.phone}</a>
        {block.phoneNote && <small>{block.phoneNote}</small>}
      </p>
    )}
  </>
)

/* ---------- Questions ---------- */

export const Questions: React.FC<{ block: GeAccordionBlock }> = ({ block }) => (
  <div>
    {(block.items || []).map((item, i) => (
      <details className="hd-q" key={item.id || i} open={block.openFirst !== false && i === 0}>
        <summary>
          {item.title}
          <svg
            aria-hidden="true"
            fill="none"
            height="24"
            stroke="#c23a3c"
            strokeWidth="2.6"
            viewBox="0 0 24 24"
            width="24"
          >
            <path d="M4 12h16" />
            <path className="hd-q-v" d="M12 4v16" />
          </svg>
        </summary>
        <div className="hd-mut">
          <Paragraphs text={item.text} />
        </div>
      </details>
    ))}
  </div>
)

/* ---------- Icons ---------- */

export const Chevron: React.FC<{ color: string; size?: number }> = ({ color, size = 44 }) => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    height={size}
    viewBox="0 0 40 44"
    width={(size * 40) / 44}
  >
    <path d="M0 0h16l22 22-22 22H0l22-22z" fill={color} />
  </svg>
)

export const PlayIcon: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg aria-hidden="true" fill="#fff" height={size} viewBox="0 0 24 24" width={size}>
    <path d="M7 4v16l13-8z" />
  </svg>
)
