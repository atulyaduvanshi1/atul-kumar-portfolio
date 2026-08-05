import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useUI } from '@/hooks/useUI'

export function CustomCursor() {
  const isFinePointer = useMediaQuery('(pointer: fine)')
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const { cursorVariant } = useUI()
  const [visible, setVisible] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springConfig = { damping: 28, stiffness: 320, mass: 0.5 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) return

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)
    }
    const hide = () => setVisible(false)

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', hide)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', hide)
    }
  }, [isFinePointer, prefersReducedMotion, x, y, visible])

  if (!isFinePointer || prefersReducedMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] mix-blend-difference"
      style={{ x: springX, y: springY, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        animate={{
          width:
            cursorVariant === 'link' ? 48 : cursorVariant === 'text' ? 4 : 16,
          height:
            cursorVariant === 'link' ? 48 : cursorVariant === 'text' ? 24 : 16,
        }}
        transition={{ type: 'spring', damping: 24, stiffness: 300 }}
      />
    </motion.div>
  )
}
