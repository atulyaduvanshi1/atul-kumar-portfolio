import { useMemo } from 'react'
import { useUI } from './useUI'
import type { CursorVariant } from '@/context/ui-context'

export function useCursorHover(variant: CursorVariant = 'link') {
  const { setCursorVariant } = useUI()

  return useMemo(
    () => ({
      onMouseEnter: () => setCursorVariant(variant),
      onMouseLeave: () => setCursorVariant('default'),
    }),
    [setCursorVariant, variant],
  )
}
