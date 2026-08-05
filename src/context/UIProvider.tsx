import { useMemo, useState, type ReactNode } from 'react'
import { UIContext, type CursorVariant } from './ui-context'

export function UIProvider({ children }: { children: ReactNode }) {
  const [isMobileNavOpen, setMobileNavOpen] = useState(false)
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>('default')

  const value = useMemo(
    () => ({
      isMobileNavOpen,
      setMobileNavOpen,
      cursorVariant,
      setCursorVariant,
    }),
    [isMobileNavOpen, cursorVariant],
  )

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}
