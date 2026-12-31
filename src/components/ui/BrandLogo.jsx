export function BrandLogo({ className = 'h-10 w-10', idSuffix = 'main' }) {
  const gradId = `nizam-grad-${idSuffix}`
  const edgeId = `nizam-edge-${idSuffix}`

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="NizamTech logo"
      role="img"
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="55%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id={edgeId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A5B4FC" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Architectural hexagonal shield base */}
      <path
        d="M24 3.5L41.75 13.75V34.25L24 44.5L6.25 34.25V13.75L24 3.5Z"
        fill="#0B1020"
        stroke={`url(#${edgeId})`}
        strokeWidth="1.5"
      />

      {/* Subtle inner frame */}
      <path
        d="M24 7.5L38.3 15.75V32.25L24 40.5L9.7 32.25V15.75L24 7.5Z"
        fill={`url(#${gradId})`}
        fillOpacity="0.16"
      />

      {/* Precision geometric 'N' monogram representing NizamTech */}
      <path
        d="M15.5 33V15.5H19.8L28.2 26.8V15.5H32.5V33H28.2L19.8 21.7V33H15.5Z"
        fill={`url(#${gradId})`}
      />

      {/* Structural circuit nodes — sharp tech engineering accent */}
      <rect x="14.2" y="14.2" width="3.2" height="3.2" rx="0.8" fill="#67E8F9" />
      <rect x="30.6" y="30.6" width="3.2" height="3.2" rx="0.8" fill="#A5B4FC" />
    </svg>
  )
}
