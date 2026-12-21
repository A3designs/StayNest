export const pageContainerClass =
  'mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8'

export const panelClass =
  'rounded-xl border border-primary/10 bg-white shadow-panel'

export const factTileClass = 'rounded-lg bg-sage/40 px-4 py-3'

export const pillClass = (isActive, sizeClass = 'text-sm') =>
  `inline-flex min-h-11 items-center rounded-lg ${sizeClass} font-semibold transition ${
    isActive
      ? 'bg-secondary text-white'
      : 'border border-primary/15 bg-white text-primary hover:bg-sage/60'
  }`
