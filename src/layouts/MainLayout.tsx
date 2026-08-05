import type { ReactNode } from 'react'
import { Header } from '@/components/common/Header'
import { Footer } from '@/components/common/Footer'
import { BackToTop } from '@/components/common/BackToTop'
import { CustomCursor } from '@/components/common/CustomCursor'

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="relative overflow-x-clip">
      <CustomCursor />
      <Header />
      <main>{children}</main>
      <Footer />
      <BackToTop />
    </div>
  )
}
