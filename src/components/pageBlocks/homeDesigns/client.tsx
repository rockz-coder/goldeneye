'use client'

import Link from 'next/link'
import React, { useState } from 'react'

import { Media } from '@/components/Media'
import { formatTaka } from '@/lib/property/section'
import type { GeEmiBlock, Media as MediaType } from '@/payload-types'

import { Arrow } from '../buttons'
import { HeadingText } from '../text'

/* Goldeneye: interactive parts of the two home designs. */

const taka = (n: number) => `৳${Math.round(n).toLocaleString('en-IN')}`

/* ---------- EMI calculator ---------- */

const Range: React.FC<{
  id: string
  label: string
  shown: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
}> = ({ id, label, shown, value, min, max, step, onChange }) => (
  <div className="hd-range">
    <p>
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{shown}</output>
    </p>
    <input
      id={id}
      max={max}
      min={min}
      onChange={(e) => onChange(Number(e.target.value))}
      step={step}
      style={{ '--p': `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
      type="range"
      value={value}
    />
  </div>
)

export const DesignEmi: React.FC<{ block: GeEmiBlock; look: 'panel' | 'big' }> = ({
  block,
  look,
}) => {
  const [price, setPrice] = useState(block.price || 12_000_000)
  const [down, setDown] = useState(block.down || 20)
  const [years, setYears] = useState(block.years || 15)
  const [rate, setRate] = useState(block.rate || 10)

  const loan = price * (1 - down / 100)
  const r = rate / 1200
  const n = years * 12
  const emi = (loan * r * (1 + r) ** n) / ((1 + r) ** n - 1)
  const total = emi * n

  const sliders = (
    <div className="grid gap-[30px]">
      <Range
        id="hd-price"
        label="Property price"
        max={50_000_000}
        min={3_000_000}
        onChange={setPrice}
        shown={formatTaka(price)}
        step={500_000}
        value={price}
      />
      <Range
        id="hd-down"
        label="Down payment"
        max={60}
        min={10}
        onChange={setDown}
        shown={`${down}%, ${formatTaka((price * down) / 100)}`}
        step={5}
        value={down}
      />
      <Range
        id="hd-years"
        label="Tenure"
        max={25}
        min={5}
        onChange={setYears}
        shown={`${years} years`}
        step={1}
        value={years}
      />
      <Range
        id="hd-rate"
        label="Interest rate"
        max={14}
        min={7}
        onChange={setRate}
        shown={`${rate}%`}
        step={0.25}
        value={rate}
      />
    </div>
  )
  const button = (cls: string) =>
    block.link?.label && block.link.url ? (
      <Link
        className={`ge-btn inline-flex h-14 items-center justify-center gap-2.5 px-6 font-semibold no-underline ${cls}`}
        href={block.link.url}
      >
        {block.link.label}
        <Arrow />
      </Link>
    ) : null

  return look === 'panel' ? (
    <>
      <div>
        <h2 className="mb-9 md:mb-11">
          <HeadingText text={block.heading} />
        </h2>
        {sliders}
        {block.note && <p className="hd-mut mt-7 text-[15px]">{block.note}</p>}
      </div>
      <div className="emi-panel">
        Estimated monthly instalment
        <strong aria-live="polite">{taka(emi)}</strong>
        <p>
          <span>Loan amount</span>
          <b>{formatTaka(loan)}</b>
        </p>
        <p>
          <span>Total interest</span>
          <b>{formatTaka(total - loan)}</b>
        </p>
        <p>
          <span>Total payable</span>
          <b>{formatTaka(total)}</b>
        </p>
        <div className="mt-6">{button('bg-white text-ge-ink')}</div>
      </div>
    </>
  ) : (
    <>
      <div>
        <h2>
          <HeadingText goldClass="" text={block.heading} />
        </h2>
        <strong aria-live="polite" className="emi-big">
          {taka(emi)}
        </strong>
        <p className="mb-8 text-[17px] md:text-[19px]">
          a month for a {formatTaka(price)} flat. {formatTaka(total)} in total over {years} years.
        </p>
        {button('bg-[#edbe73] text-ge-ink')}
      </div>
      <div>
        {sliders}
        {block.note && <p className="mt-7 text-[15px]">{block.note}</p>}
      </div>
    </>
  )
}

/* ---------- What homeowners say ---------- */

export type Quote = { id: string; quote: string; name: string; meta: string | null }

export const DesignQuotes: React.FC<{
  items: Quote[]
  heading?: string | null
  /** Red skyline: house-shaped photo on the right */
  photo?: MediaType | null
  /** Logo window: arrows above the quote */
  mark?: React.ReactNode
}> = ({ items, heading, photo, mark }) => {
  const [active, setActive] = useState(0)
  const t = items[active]
  if (!t) return null
  return (
    <>
      <div>
        {mark}
        <h2 className="sr-only">{heading || 'What our homeowners say'}</h2>
        <figure aria-live="polite" className="m-0">
          <blockquote className="hd-quote">{t.quote}</blockquote>
          <figcaption>
            <strong className="font-semibold">{t.name}</strong>
            {t.meta && <span className="block">{t.meta}</span>}
          </figcaption>
        </figure>
        {items.length > 1 && (
          <div className="hd-quote-nav">
            <button
              aria-label="Previous homeowner"
              onClick={() => setActive((active + items.length - 1) % items.length)}
              type="button"
            >
              <span className="block rotate-180">
                <Arrow size={20} />
              </span>
            </button>
            <button
              aria-label="Next homeowner"
              onClick={() => setActive((active + 1) % items.length)}
              type="button"
            >
              <Arrow size={20} />
            </button>
            <span className="tabular-nums">
              {active + 1} of {items.length}
            </span>
          </div>
        )}
      </div>
      {photo && (
        <div className="hd-house relative hidden h-[380px] md:block">
          <Media fill imgClassName="object-cover object-[80%_50%]" resource={photo} size="300px" />
        </div>
      )}
    </>
  )
}
