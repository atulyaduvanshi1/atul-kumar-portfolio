import { ArrowUp } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { useCursorHover } from '@/hooks/useCursorHover'

export function BackToTop() {
  const visible = useScrollPosition(480)
  const cursorProps = useCursorHover()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.2 }}
          aria-label="Back to top"
          className="glass fixed right-6 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-full text-foreground shadow-lg sm:right-8 sm:bottom-8"
          {...cursorProps}
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
