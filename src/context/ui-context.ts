import { createContext } from 'react'

export type CursorVariant = 'default' | 'link' | 'text'

export interface UIContextValue {
  isMobileNavOpen: boolean
  setMobileNavOpen: (open: boolean) => void
  cursorVariant: CursorVariant
  setCursorVariant: (variant: CursorVariant) => void
}

export const UIContext = createContext<UIContextValue | null>(null)
