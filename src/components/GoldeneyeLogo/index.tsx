import React from 'react'

import { cn } from '@/utilities/ui'

type Props = {
  className?: string
  /** Background colour of the square mark */
  markBg?: string
  /** Show the small "Developers Ltd" line under the name */
  showTagline?: boolean
  size?: number
}

/** Goldeneye eye mark + wordmark, drawn from the design (no image file needed). */
export const GoldeneyeLogo: React.FC<Props> = ({
  className,
  markBg = '#151D45',
  showTagline = true,
  size = 42,
}) => {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <svg aria-hidden="true" height={size} viewBox="0 0 42 42" width={size}>
        <rect fill={markBg} height="42" rx="11" width="42" />
        <path
          d="M8 22c4.5-6.5 8.6-9.5 13-9.5s8.5 3 13 9.5c-4.5 6.5-8.6 9.5-13 9.5S12.5 28.5 8 22z"
          fill="none"
          stroke="#C9A35C"
          strokeWidth="2.2"
        />
        <circle cx="21" cy="22" fill="#C9A35C" r="4.6" />
        <path d="M21 6v4" stroke="#C9A35C" strokeLinecap="round" strokeWidth="2.2" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="ge-disp text-[22px] font-bold">Goldeneye</span>
        {showTagline && (
          <span className="mt-1 text-[10.5px] uppercase tracking-[0.18em] opacity-[.78]">
            Developers Ltd
          </span>
        )}
      </span>
    </span>
  )
}
