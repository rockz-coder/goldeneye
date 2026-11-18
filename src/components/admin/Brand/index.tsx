import React from 'react'

/* Goldeneye: admin branding (login logo, small icon, login heading). */

const Mark: React.FC<{ size: number }> = ({ size }) => (
  <svg aria-hidden="true" height={size} viewBox="0 0 42 42" width={size}>
    <rect fill="#151D45" height="42" rx="11" width="42" />
    <path
      d="M8 22c4.5-6.5 8.6-9.5 13-9.5s8.5 3 13 9.5c-4.5 6.5-8.6 9.5-13 9.5S12.5 28.5 8 22z"
      fill="none"
      stroke="#C9A35C"
      strokeWidth="2.2"
    />
    <circle cx="21" cy="22" fill="#C9A35C" r="4.6" />
    <path d="M21 6v4" stroke="#C9A35C" strokeLinecap="round" strokeWidth="2.2" />
  </svg>
)

/** Shown on the login / create-first-user screens. */
export const AdminLogo: React.FC = () => (
  <span className="ge-brand">
    <Mark size={46} />
    <span className="ge-brand__text">
      <span className="ge-brand__name">Goldeneye</span>
      <span className="ge-brand__sub">Admin</span>
    </span>
  </span>
)

/** Small mark used by Payload in the top bar. */
export const AdminIcon: React.FC = () => <Mark size={26} />

/** Heading above the login form (design A1). */
export const LoginHeading: React.FC = () => (
  <div className="ge-login-heading">
    <h1>Sign in</h1>
    <p>Goldeneye Developers Limited · website admin</p>
  </div>
)
