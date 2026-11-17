import React from 'react'

/** Goldeneye: placeholder note for the "Page sections (overrides)" tab (built in Phase 4). */
export const ComingSoonNote: React.FC = () => (
  <div
    style={{
      padding: '16px 20px',
      borderRadius: 8,
      border: '1px dashed var(--theme-elevation-250)',
      background: 'var(--theme-elevation-50)',
      lineHeight: 1.6,
    }}
  >
    <strong>Coming in the next step.</strong>
    <br />
    Here you will be able to give this property its own version of a page section (for example its
    own Gallery or Construction progress). If you do not add a section here, the template&apos;s
    default content is shown.
  </div>
)
