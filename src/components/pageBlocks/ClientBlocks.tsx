'use client'

import Link from 'next/link'
import React, { useState } from 'react'

import { Media } from '@/components/Media'
import { isValidPhone } from '@/components/property/leads'
import type { GeTimelineBlock, Media as MediaType } from '@/payload-types'
import { cn } from '@/utilities/ui'

import { Eyebrow, HeadingText, h2Big } from './text'

/* Goldeneye: interactive page blocks (client components). */

/* ------------------------------ Timeline ------------------------------ */

export const TimelineBlock: React.FC<Pick<GeTimelineBlock, 'eyebrow' | 'heading' | 'items'>> = ({
  eyebrow,
  heading,
  items,
}) => {
  const list = items || []
  const [active, setActive] = useState(Math.max(0, list.length - 1))
  if (!list.length) return null
  return (
    <section className="bg-ge-ink text-white">
      <div className="ge-wrap flex flex-wrap items-start gap-14 py-20 md:py-[120px]">
        <div className="flex-[1_1_360px] md:sticky md:top-10">
          <Eyebrow className="text-ge-gold" text={eyebrow} />
          {heading && (
            <h2 className={h2Big}>
              <HeadingText goldClass="text-ge-gold" text={heading} />
            </h2>
          )}
          <p
            aria-live="polite"
            className="ge-disp m-0 mt-8 text-[110px] font-semibold leading-[.8] tabular-nums text-ge-gold md:mt-10 md:text-[160px]"
          >
            {list[active]?.year}
          </p>
        </div>
        <ol className="m-0 flex flex-[1_1_520px] list-none flex-col p-0">
          {list.map((m, i) => {
            const on = i === active
            return (
              <li key={m.id || i}>
                <button
                  aria-pressed={on}
                  className={cn(
                    'flex w-full cursor-pointer items-start gap-5 border-0 border-t border-white/15 bg-transparent py-[30px] text-left text-white transition-opacity duration-400 md:gap-7',
                    on ? 'opacity-100' : 'opacity-55 hover:opacity-80',
                  )}
                  onClick={() => setActive(i)}
                  type="button"
                >
                  <span
                    className={cn(
                      'ge-disp w-[72px] shrink-0 text-[26px] font-semibold tabular-nums md:w-24 md:text-[30px]',
                      on ? 'text-ge-gold' : 'text-white',
                    )}
                  >
                    {m.year}
                  </span>
                  <span>
                    <span className="ge-disp block text-[22px] font-semibold leading-[1.15] md:text-[26px]">
                      {m.title}
                    </span>
                    {m.text && (
                      <span className="mt-2 block text-[15.5px] leading-[1.6] text-[#C7C5BD]">
                        {m.text}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------ Portfolio ------------------------------ */

export type PortfolioItem = {
  id: string
  name: string
  location: string | null
  year: string | null
  status: 'completed' | 'ongoing' | 'upcoming'
  url: string | null
  image: MediaType | null
}

const STATUS = {
  completed: { label: 'Completed', cls: 'bg-ge-ok-bg text-ge-ok' },
  ongoing: { label: 'Ongoing', cls: 'bg-ge-warn-bg text-ge-warn' },
  upcoming: { label: 'Upcoming', cls: 'bg-white text-ge-ink' },
} as const

export const PortfolioGrid: React.FC<{
  heading?: string | null
  showFilter?: boolean | null
  items: PortfolioItem[]
}> = ({ heading, showFilter, items }) => {
  const [filter, setFilter] = useState<'all' | PortfolioItem['status']>('all')
  if (!items.length) return null
  const statuses = (['completed', 'ongoing', 'upcoming'] as const).filter((s) =>
    items.some((i) => i.status === s),
  )
  const shown = items.filter((i) => filter === 'all' || i.status === filter)

  return (
    <section className="ge-wrap pb-16 md:pb-[120px]">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        {heading && (
          <h2 className={h2Big}>
            <HeadingText text={heading} />
          </h2>
        )}
        {showFilter !== false && statuses.length > 1 && (
          <div
            aria-label="Filter by status"
            className="flex flex-wrap gap-1 rounded-full bg-ge-paper-2 p-1"
            role="group"
          >
            {(['all', ...statuses] as const).map((s) => (
              <button
                aria-pressed={filter === s}
                className={cn(
                  'h-10 cursor-pointer rounded-full border-0 px-4 text-sm font-semibold',
                  filter === s ? 'bg-ge-ink text-white' : 'bg-transparent text-ge-ink',
                )}
                key={s}
                onClick={() => setFilter(s)}
                type="button"
              >
                {s === 'all' ? 'All' : STATUS[s].label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-5">
        {shown.map((p) => {
          const body = (
            <>
              <span
                className={cn(
                  'ge-zoom relative block aspect-[4/3]',
                  p.image ? 'bg-ge-navy' : 'bg-ge-gold-soft',
                )}
              >
                {p.image ? (
                  <Media
                    fill
                    imgClassName="object-cover"
                    resource={p.image}
                    size="(max-width: 860px) 100vw, 33vw"
                  />
                ) : (
                  <span className="ge-disp absolute inset-0 grid place-items-center px-6 text-center text-[22px] font-semibold text-ge-gold-ink">
                    {p.name}
                  </span>
                )}
                <span
                  className={cn(
                    'absolute left-3 top-3 rounded-full px-2.5 py-[5px] text-xs font-bold',
                    STATUS[p.status].cls,
                  )}
                >
                  {STATUS[p.status].label}
                </span>
              </span>
              <span className="flex items-end justify-between gap-3 px-5 py-[18px]">
                <span>
                  <span className="ge-disp block text-[21px] font-semibold">{p.name}</span>
                  {p.location && <span className="text-sm text-ge-muted">{p.location}</span>}
                </span>
                {p.year && (
                  <span className="whitespace-nowrap text-right text-[13.5px] tabular-nums text-ge-muted">
                    {p.year}
                  </span>
                )}
              </span>
            </>
          )
          const cls =
            'ge-lift flex flex-col overflow-hidden rounded-[22px] border border-ge-line bg-white text-ge-ink no-underline'
          return p.url ? (
            <Link className={cls} href={p.url} key={p.id}>
              {body}
            </Link>
          ) : (
            <div className={cls} key={p.id}>
              {body}
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ------------------------------ Contact form + offices ------------------------------ */

export type SimpleFormField = {
  blockType: string
  name: string
  label?: string | null
  required?: boolean | null
  defaultValue?: string | null
  options?: { label: string; value: string }[] | null
}

export type Office = {
  id: string
  tab: string
  name?: string | null
  address?: string | null
  hours?: string | null
  phone?: string | null
  mapEmbedUrl?: string | null
  directionsUrl?: string | null
}

type ContactFormProps = {
  formId: number | string | null
  fields: SimpleFormField[]
  properties: string[]
  heading?: string | null
  submitLabel?: string | null
  note?: string | null
  successTitle?: string | null
  successText?: string | null
  offices: Office[]
}

const inputCls = (bad: boolean) =>
  cn(
    'h-[52px] w-full rounded-xl border-[1.5px] bg-white px-4 text-[15px] text-ge-ink',
    bad ? 'border-[#A33A2B]' : 'border-ge-line',
  )

/** "Morning (10am – 1pm)" → ["Morning", "10am – 1pm"] */
const splitOption = (label: string): [string, string | null] => {
  const m = /^(.*?)\s*\(([^)]+)\)\s*$/.exec(label)
  return m ? [m[1], m[2]] : [label, null]
}

const initialValues = (fields: SimpleFormField[]) =>
  Object.fromEntries(
    fields.map((f) => [
      f.name,
      f.defaultValue ?? (f.blockType === 'select' && f.options?.length ? f.options[0].value : ''),
    ]),
  ) as Record<string, string>

export const ContactFormSection: React.FC<ContactFormProps> = ({
  formId,
  fields,
  properties,
  heading,
  submitLabel,
  note,
  successTitle,
  successText,
  offices,
}) => {
  const [values, setValues] = useState<Record<string, string>>(() => initialValues(fields))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [ref, setRef] = useState<string | null>(null)
  const [office, setOffice] = useState(0)

  const set = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((e) => ({ ...e, [name]: '' }))
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    for (const f of fields) {
      const v = (values[f.name] || '').trim()
      if (f.required && !v) errs[f.name] = `Please fill in ${(f.label || f.name).toLowerCase()}.`
      else if (v && f.name === 'phone' && !isValidPhone(v))
        errs[f.name] = 'Enter a valid Bangladeshi mobile number.'
      else if (v && f.blockType === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))
        errs[f.name] = 'That email doesn’t look right.'
    }
    setErrors(errs)
    if (Object.keys(errs).length || !formId) {
      if (!formId) setState('error')
      return
    }
    setState('sending')
    try {
      const submissionData = Object.entries(values)
        .filter(([, v]) => String(v).trim() !== '')
        .map(([field, value]) => ({ field, value: String(value).trim() }))
      const res = await fetch('/api/form-submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: formId, submissionData }),
      })
      if (!res.ok) throw new Error(String(res.status))
      const json = (await res.json().catch(() => null)) as { doc?: { id?: number | string } } | null
      setRef(json?.doc?.id ? `GE-${String(json.doc.id).padStart(5, '0')}` : null)
      setState('sent')
    } catch {
      setState('error')
    }
  }

  const reset = () => {
    setValues(initialValues(fields))
    setErrors({})
    setRef(null)
    setState('idle')
  }

  // Short fields sit two by two; buttons and the message take the full width
  const isShort = (f: SimpleFormField) =>
    ['text', 'email', 'number'].includes(f.blockType) ||
    (f.blockType === 'select' && (f.options?.length || 0) > 5)
  const groups: SimpleFormField[][] = []
  for (const f of fields) {
    const last = groups[groups.length - 1]
    if (isShort(f) && last && isShort(last[0])) last.push(f)
    else groups.push([f])
  }

  const renderField = (f: SimpleFormField) => {
    const id = `ge-c-${f.name}`
    const label = `${f.label || f.name}${f.required ? ' *' : ''}`
    const err = errors[f.name]
    const value = values[f.name] ?? ''
    const errNode = (
      <span className="min-h-[1em] text-[13px] text-[#A33A2B]" id={`${id}-e`}>
        {err}
      </span>
    )

    if (f.name === 'property' && f.blockType === 'text') {
      return (
        <div className="flex flex-col gap-1.5" key={f.name}>
          <label className="text-sm font-semibold" htmlFor={id}>
            {label}
          </label>
          <select
            className={inputCls(!!err)}
            id={id}
            onChange={(e) => set(f.name, e.target.value)}
            value={value}
          >
            <option value="">Not sure yet</option>
            {properties.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {errNode}
        </div>
      )
    }

    if (f.blockType === 'textarea') {
      return (
        <div className="flex flex-col gap-1.5" key={f.name}>
          <label className="text-sm font-semibold" htmlFor={id}>
            {label}
          </label>
          <textarea
            aria-describedby={`${id}-e`}
            aria-invalid={!!err}
            className={cn(inputCls(!!err), 'h-auto resize-y py-3.5')}
            id={id}
            onChange={(e) => set(f.name, e.target.value)}
            rows={4}
            value={value}
          />
          {errNode}
        </div>
      )
    }

    if (f.blockType === 'select') {
      const options = f.options || []
      if (options.length > 5) {
        return (
          <div className="flex flex-col gap-1.5" key={f.name}>
            <label className="text-sm font-semibold" htmlFor={id}>
              {label}
            </label>
            <select
              className={inputCls(!!err)}
              id={id}
              onChange={(e) => set(f.name, e.target.value)}
              value={value}
            >
              {options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            {errNode}
          </div>
        )
      }
      const withSub = options.some((o) => splitOption(o.label)[1])
      return (
        <fieldset className="m-0 border-0 p-0" key={f.name}>
          <legend className="mb-2.5 text-sm font-semibold">{label}</legend>
          <div
            className={
              withSub
                ? 'grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-2'
                : 'flex flex-wrap gap-2'
            }
          >
            {options.map((o) => {
              const on = value === o.value
              const [main, sub] = splitOption(o.label)
              return withSub ? (
                <button
                  aria-pressed={on}
                  className={cn(
                    'cursor-pointer rounded-[14px] border-[1.5px] px-3.5 py-3 text-left',
                    on ? 'border-ge-ink bg-ge-paper' : 'border-ge-line bg-white',
                  )}
                  key={o.value}
                  onClick={() => set(f.name, o.value)}
                  type="button"
                >
                  <span className="block text-[14.5px] font-semibold">{main}</span>
                  {sub && <span className="text-[12.5px] text-ge-muted">{sub}</span>}
                </button>
              ) : (
                <button
                  aria-pressed={on}
                  className={cn(
                    'h-[42px] cursor-pointer rounded-full border-[1.5px] px-4 text-sm font-semibold',
                    on
                      ? 'border-ge-ink bg-ge-ink text-white'
                      : 'border-ge-line bg-white text-ge-ink',
                  )}
                  key={o.value}
                  onClick={() => set(f.name, o.value)}
                  type="button"
                >
                  {main}
                </button>
              )
            })}
          </div>
          {err && <span className="mt-1.5 block text-[13px] text-[#A33A2B]">{err}</span>}
        </fieldset>
      )
    }

    return (
      <div className="flex flex-col gap-1.5" key={f.name}>
        <label className="text-sm font-semibold" htmlFor={id}>
          {label}
        </label>
        <input
          aria-describedby={`${id}-e`}
          aria-invalid={!!err}
          className={inputCls(!!err)}
          id={id}
          inputMode={f.name === 'phone' ? 'tel' : undefined}
          onChange={(e) => set(f.name, e.target.value)}
          placeholder={f.name === 'phone' ? '01XXX-XXXXXX' : undefined}
          type={
            f.blockType === 'email'
              ? 'email'
              : f.name === 'phone'
                ? 'tel'
                : f.blockType === 'number'
                  ? 'number'
                  : 'text'
          }
          value={value}
        />
        {errNode}
      </div>
    )
  }

  const o = offices[office]
  const embed =
    o?.mapEmbedUrl && /^https:\/\/www\.google\.com\/maps\/embed/.test(o.mapEmbedUrl)
      ? o.mapEmbedUrl
      : null

  return (
    <section className="ge-wrap flex flex-wrap items-start gap-8 pb-20 md:pb-[112px]">
      <div className="min-w-0 flex-[3_1_560px] rounded-[28px] border border-ge-line bg-white p-6 md:p-11">
        {state === 'sent' ? (
          <div className="flex min-h-[460px] flex-col justify-center gap-4" role="status">
            <span className="grid size-16 place-items-center rounded-full bg-ge-ok-bg">
              <svg
                aria-hidden="true"
                fill="none"
                height="30"
                stroke="#1F6B4A"
                strokeWidth="2.4"
                viewBox="0 0 24 24"
                width="30"
              >
                <path d="m5 12 5 5L20 7" />
              </svg>
            </span>
            <h2 className="ge-disp m-0 text-[40px] font-semibold">
              {successTitle || 'Message received.'}
            </h2>
            <p className="m-0 max-w-[460px] text-[16.5px] text-ge-muted">
              {ref && (
                <>
                  Reference <strong className="tabular-nums text-ge-ink">{ref}</strong>.{' '}
                </>
              )}
              {successText || 'We will contact you soon.'}
            </p>
            <button
              className="cursor-pointer self-start border-0 bg-transparent p-0 font-semibold text-ge-navy underline"
              onClick={reset}
              type="button"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form className="flex flex-col gap-[22px]" noValidate onSubmit={submit}>
            {heading && (
              <h2 className="ge-disp m-0 text-[30px] font-semibold md:text-[36px]">{heading}</h2>
            )}
            {groups.map((g, i) =>
              g.length > 1 || isShort(g[0]) ? (
                <div
                  className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-[18px] gap-y-1"
                  key={i}
                >
                  {g.map(renderField)}
                </div>
              ) : (
                renderField(g[0])
              ),
            )}
            {state === 'error' && (
              <p
                className="m-0 rounded-xl bg-[#FBE9E6] px-4 py-3 text-sm text-[#A33A2B]"
                role="alert"
              >
                Sorry, the message could not be sent. Please call or WhatsApp us instead.
              </p>
            )}
            <button
              className="ge-btn inline-flex h-[58px] cursor-pointer items-center justify-center gap-2.5 rounded-full border-0 bg-ge-ink text-base font-bold text-white disabled:opacity-60"
              disabled={state === 'sending'}
              type="submit"
            >
              {state === 'sending' ? 'Sending…' : submitLabel || 'Send message'}
              <svg
                aria-hidden="true"
                className="ge-arr"
                fill="none"
                height="16"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
                width="16"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
            {note && <p className="m-0 text-[13px] text-ge-muted">{note}</p>}
          </form>
        )}
      </div>

      {o && (
        <aside aria-label="Offices" className="flex min-w-0 flex-[2_1_380px] flex-col gap-3.5">
          {offices.length > 1 && (
            <div
              className="flex flex-wrap gap-1 self-start rounded-full bg-ge-paper-2 p-1"
              role="tablist"
            >
              {offices.map((of, i) => (
                <button
                  aria-selected={i === office}
                  className={cn(
                    'h-10 cursor-pointer rounded-full border-0 px-4 text-sm font-semibold',
                    i === office ? 'bg-ge-ink text-white' : 'bg-transparent text-ge-ink',
                  )}
                  key={of.id}
                  onClick={() => setOffice(i)}
                  role="tab"
                  type="button"
                >
                  {of.tab}
                </button>
              ))}
            </div>
          )}
          <div className="relative h-[280px] overflow-hidden rounded-[24px] border border-ge-line bg-[#E8E4DA]">
            {embed ? (
              <iframe
                allowFullScreen
                className="absolute inset-0 size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={embed}
                title={`Map: ${o.name || o.tab}`}
              />
            ) : (
              <>
                <div aria-hidden="true" className="absolute inset-x-0 top-[54%] h-3.5 bg-white" />
                <div aria-hidden="true" className="absolute inset-y-0 left-[36%] w-2.5 bg-white" />
                <div
                  aria-hidden="true"
                  className="absolute left-[62%] top-[10%] h-[30%] w-[26%] rounded-[14px] bg-[#D6E2CF]"
                />
                <span className="absolute left-[48%] top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
                  <span className="whitespace-nowrap rounded-xl bg-ge-ink px-3 py-2 text-[13px] font-bold text-white">
                    {o.tab}
                  </span>
                  <span className="h-3.5 w-0.5 bg-ge-ink" />
                </span>
              </>
            )}
          </div>
          <div className="flex flex-col gap-3.5 rounded-[24px] border border-ge-line bg-white p-[26px]">
            {(o.name || o.tab) && (
              <h2 className="ge-disp m-0 text-[26px] font-semibold">{o.name || o.tab}</h2>
            )}
            {o.address && <p className="m-0 whitespace-pre-line leading-[1.6]">{o.address}</p>}
            {(o.hours || o.phone) && (
              <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-[18px] gap-y-2 text-[14.5px]">
                {o.hours && (
                  <>
                    <dt className="text-ge-muted">Hours</dt>
                    <dd className="m-0">{o.hours}</dd>
                  </>
                )}
                {o.phone && (
                  <>
                    <dt className="text-ge-muted">Phone</dt>
                    <dd className="m-0">
                      <a className="text-ge-ink" href={`tel:${o.phone.replace(/[^\d+]/g, '')}`}>
                        {o.phone}
                      </a>
                    </dd>
                  </>
                )}
              </dl>
            )}
            {o.directionsUrl && (
              <a
                className="ge-btn inline-flex h-[46px] items-center self-start rounded-full bg-ge-ink px-5 text-sm font-semibold text-white no-underline"
                href={o.directionsUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                Get directions ↗
              </a>
            )}
          </div>
        </aside>
      )}
    </section>
  )
}
