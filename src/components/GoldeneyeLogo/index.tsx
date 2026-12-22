import React from 'react'

import { cn } from '@/utilities/ui'

/*
 * Goldeneye: brand logo — Goldeneye Consortium LTD. (red + gold, Dec 2026).
 * Two 45° arrow shapes + the name. Drawn in code (no image file).
 */

type MarkProps = {
  /** Height in px */
  size?: number
  red?: string
  gold?: string
  className?: string
}

/** The mark alone (header, footer, admin; the favicon uses the same shape). */
export const GclMark: React.FC<MarkProps> = ({
  size = 38,
  red = '#d34849',
  gold = '#c49043',
  className,
}) => (
  <svg
    aria-hidden="true"
    className={cn('shrink-0', className)}
    height={size}
    viewBox="0 0 144 114"
    width={(size * 144) / 114}
  >
    <path d="M56 .5h34L34 56l37 37-17 18L.5 56.5zM81 31l18 16.5-8 8.5H57z" fill={red} />
    <path d="M85 30l33-1 26 27-54 58H57l56-57.5z" fill={gold} />
  </svg>
)

type Props = {
  className?: string
  /** White version for red and dark backgrounds */
  mono?: boolean
  size?: number
}

export const GoldeneyeLogo: React.FC<Props> = ({ className, mono, size = 36 }) => (
  <span className={cn('flex items-center gap-2.5 sm:gap-3', className)}>
    <GclMark
      className="h-7 w-auto sm:h-auto"
      gold={mono ? '#edbe73' : undefined}
      red={mono ? '#ffffff' : undefined}
      size={size}
    />
    <span
      className={cn(
        'whitespace-nowrap font-display text-[16px] font-bold leading-none tracking-[-0.01em] sm:text-[20px]',
        !mono && 'text-[#c49043]',
      )}
    >
      Goldeneye Consortium LTD.
    </span>
  </span>
)
