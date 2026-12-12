// Eşya kategorileri için büyük çizgi ikonlar (ana sayfa kategori ızgarası ve kartlar).
// Ana çizgi currentColor, küçük vurgu parçaları --c-accent rengindedir.
const ozellik = {
  viewBox: '0 0 64 64',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}
const vurgu = { stroke: 'var(--c-accent)' }

const CIZIMLER = {
  telefon: (
    <>
      <rect x="19" y="5" width="26" height="54" rx="6" />
      <path d="M19 13h26M19 49h26M29 9h6" />
      <path d="M29 54h6" {...vurgu} />
      <path d="m33 24-5 8h8l-5 8" {...vurgu} />
    </>
  ),
  kulaklik: (
    <>
      <rect x="12" y="30" width="40" height="26" rx="11" />
      <path d="M12 39h40" />
      <circle cx="32" cy="47" r="1.6" fill="var(--c-accent)" {...vurgu} />
      <circle cx="23" cy="15" r="6" />
      <path d="M23 21v8" />
      <circle cx="41" cy="15" r="6" />
      <path d="M41 21v8" />
    </>
  ),
  'sarj-kablosu': (
    <>
      <path d="M14 46c0-10 10-12 18-10s18 0 18-12" />
      <rect x="8" y="46" width="12" height="10" rx="3" />
      <path d="M11 56v3M17 56v3" {...vurgu} />
      <rect x="44" y="12" width="12" height="12" rx="3" transform="rotate(0 50 18)" />
      <path d="M47 12V7h6v5" {...vurgu} />
    </>
  ),
  'sarj-adaptoru': (
    <>
      <rect x="15" y="20" width="34" height="34" rx="9" />
      <path d="M26 20V8M38 20V8" {...vurgu} />
      <rect x="26" y="40" width="12" height="5" rx="2" />
      <path d="M24 30h16" opacity="0.4" />
    </>
  ),
  bisiklet: (
    <>
      <circle cx="15" cy="42" r="11" />
      <circle cx="49" cy="42" r="11" />
      <path d="M15 42 26 24h18l5 18M26 24l6 18H15M32 42l12-18" />
      <path d="M22 19h9M44 24l2-8h6" />
      <circle cx="32" cy="42" r="3" {...vurgu} />
    </>
  ),
  scooter: (
    <>
      <circle cx="13" cy="50" r="6" />
      <circle cx="51" cy="50" r="6" />
      <path d="M13 50h26l6-38" />
      <path d="M38 12h12" />
      <path d="M19 45h20" />
      <circle cx="44" cy="20" r="1.8" fill="var(--c-accent)" {...vurgu} />
    </>
  ),
  diger: (
    <>
      <path d="M32 7 53 19v26L32 57 11 45V19z" />
      <circle cx="32" cy="32" r="9" {...vurgu} />
    </>
  ),
}

export default function KategoriIkonu({ kategori }) {
  return <svg {...ozellik}>{CIZIMLER[kategori] ?? CIZIMLER.diger}</svg>
}
