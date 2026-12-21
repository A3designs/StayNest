export const panelClass =
  'rounded-2xl border border-transparent bg-white shadow-panel'

export const factTileClass = 'rounded-xl bg-background px-4 py-3'

export const pillClass = (isActive, sizeClass = 'text-sm') =>
  `inline-flex min-h-11 items-center rounded-full ${sizeClass} font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
    isActive
      ? 'bg-primary text-white'
      : 'border border-primary/15 bg-white text-primary hover:bg-sage/30'
  }`
