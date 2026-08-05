import { Download, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks, profile } from '@/data'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { useUI } from '@/hooks/useUI'
import { useCursorHover } from '@/hooks/useCursorHover'
import { buttonVariants } from '@/components/ui/button'
import { Container } from './Container'
import { cn } from '@/utils/cn'

export function Header() {
  const scrolled = useScrollPosition(24)
  const activeId = useScrollSpy(navLinks.map((l) => l.href.replace('#', '')))
  const { isMobileNavOpen, setMobileNavOpen } = useUI()
  const linkCursor = useCursorHover('link')

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'py-3' : 'py-5',
      )}
    >
      <Container>
        <div
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300',
            scrolled && 'glass shadow-lg shadow-black/20',
          )}
        >
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-foreground"
            {...linkCursor}
          >
            Atul<span className="text-accent">.</span>dev
          </a>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.href.replace('#', '')
              return (
                <a
                  key={link.href}
                  href={link.href}
                  {...linkCursor}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-surface-hover"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              )
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={profile.resumeUrl}
              download
              {...linkCursor}
              className={buttonVariants({ size: 'sm', variant: 'outline' })}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
            <a
              href="#contact"
              {...linkCursor}
              className={buttonVariants({ size: 'sm', variant: 'accent' })}
            >
              Let&apos;s talk
            </a>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-foreground lg:hidden"
            onClick={() => setMobileNavOpen(!isMobileNavOpen)}
            aria-label={isMobileNavOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileNavOpen}
          >
            {isMobileNavOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isMobileNavOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden"
          >
            <Container>
              <nav
                className="glass mt-2 flex flex-col gap-1 rounded-2xl p-4"
                aria-label="Mobile"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileNavOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/90 hover:bg-surface-hover"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
                  <a
                    href={profile.resumeUrl}
                    download
                    onClick={() => setMobileNavOpen(false)}
                    className={buttonVariants({
                      variant: 'outline',
                      size: 'sm',
                      className: 'w-full',
                    })}
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download Resume
                  </a>
                </div>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
