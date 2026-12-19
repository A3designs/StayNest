import { useEffect, useState } from 'react'
import { LOADING_DELAY_MS } from '../components/UI/Skeleton'

// Demo loading state shared by the list/detail pages.
// TODO(team): Replace the internals with real fetch state from
// JSON Server — pages keep using the returned isLoading boolean.
export function useSimulatedLoading() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(
      () => setIsLoading(false),
      LOADING_DELAY_MS,
    )
    return () => window.clearTimeout(timer)
  }, [])

  return isLoading
}
