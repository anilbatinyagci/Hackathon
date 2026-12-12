// Uygulamada kullanılan basit çizgi ikonlar. Harici ikon kütüphanesi yok.
const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const IconHome = () => (
  <svg {...base}><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>
)
export const IconCamera = () => (
  <svg {...base}><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z" /><circle cx="12" cy="13" r="4" /></svg>
)
export const IconPeople = () => (
  <svg {...base}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="17" cy="9" r="2.5" /><path d="M17 14a5 5 0 0 1 4.5 5" /></svg>
)
export const IconLeaf = () => (
  <svg {...base}><path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15" /><path d="M5 19 13 11" /></svg>
)
export const IconWrench = () => (
  <svg {...base}><path d="M15 4a5 5 0 0 0-5.6 6.6l-6 6a2 2 0 1 0 2.9 2.9l6-6A5 5 0 0 0 19 8l-3 3-2.5-.5L13 8z" /></svg>
)
export const IconQuestion = () => (
  <svg {...base}><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6" /><path d="M12 17h.01" /></svg>
)
export const IconShield = () => (
  <svg {...base}><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z" /><path d="m9 12 2.2 2.2L15.5 10" /></svg>
)
export const IconSpark = () => (
  <svg {...base}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M6.3 17.7l2.5-2.5M15.2 8.8l2.5-2.5" /></svg>
)
export const IconCheck = () => (
  <svg {...base}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
)

/** Onar logosu: onarım döngüsü (O harfi) ve ucunda yaprak. */
export const OnarLogo = ({ className = 'brand-logo' }) => (
  <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
    <rect width="40" height="40" rx="11" fill="var(--c-primary)" />
    <path d="M28.4 15A10 10 0 1 0 30 20" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
    <path d="M27.6 15.6c-.6-4.6 2.2-7.6 6.6-8.2.3 4.5-2.4 7.6-6.6 8.2z" fill="var(--c-accent)" />
    <circle cx="20" cy="20" r="3" fill="#fff" />
  </svg>
)

export const IconArrow = () => (
  <svg {...base}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
)
export const IconPin = () => (
  <svg {...base}>
    <path d="M12 21s-6-5.4-6-11a6 6 0 1 1 12 0c0 5.6-6 11-6 11z" />
    <circle cx="12" cy="10" r="2.2" />
  </svg>
)
export const IconSearch = () => (
  <svg {...base}><circle cx="11" cy="11" r="7" /><path d="m16.5 16.5 4 4" /></svg>
)
export const IconSun = () => (
  <svg {...base}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
)
export const IconMoon = () => (
  <svg {...base}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>
)
