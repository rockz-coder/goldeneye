import React from 'react'

import { cn } from '@/utilities/ui'

/*
 * Goldeneye: brand logo — GCL Property (rebrand Nov 2026).
 * A gold house outline on a navy rounded square + the "GCL / PROPERTY" wordmark.
 * Drawn in code (no image file). Swap for the client's real logo when it arrives.
 */

type MarkProps = {
  size?: number
  /** Background colour of the square */
  bg?: string
}

/** The square mark alone (header, footer, admin, favicon use the same shape). */
export const GclMark: React.FC<MarkProps> = ({ size = 42, bg = '#151D45' }) => (
  <svg aria-hidden="true" height={size} viewBox="0 0 42 42" width={size}>
    <rect fill={bg} height="42" rx="11" width="42" />
    <path
      d="M9.5 20.5 21 11l11.5 9.5"
      fill="none"
      stroke="#C9A35C"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.6"
    />
    <path
      d="M13.5 18.5V31h15V18.5"
      fill="none"
      stroke="#C9A35C"
      strokeLinejoin="round"
      strokeWidth="2.2"
    />
    <path d="M18.5 31v-6.5h5V31" fill="#C9A35C" />
  </svg>
)

type Props = {
  className?: string
  /** Background colour of the square mark */
  markBg?: string
  /** Show "GCL" with a small "PROPERTY" line (true) or "GCL Property" on one line (false) */
  showTagline?: boolean
  size?: number
}

export const GoldeneyeLogo: React.FC<Props> = ({
  className,
  markBg = '#151D45',
  showTagline = true,
  size = 42,
}) => (
  <span className={cn('flex items-center gap-3', className)}>
    <GclMark bg={markBg} size={size} />
    {showTagline ? (
      <span className="flex flex-col leading-none">
        <span className="ge-disp text-[24px] font-bold tracking-[.02em]">GCL</span>
        <span className="mt-1 text-[10.5px] uppercase tracking-[0.32em] opacity-[.78]">
          Property
        </span>
      </span>
    ) : (
      <span className="ge-disp text-[22px] font-bold leading-none">GCL Property</span>
    )}
  </span>
)
