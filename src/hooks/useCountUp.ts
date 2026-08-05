import { useEffect, useRef, useState } from 'react'
import { useMediaQuery } from './useMediaQuery'

interface UseCountUpOptions {
  end: number
  start?: boolean
  duration?: number
}

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

export function useCountUp({
  end,
  start = false,
  duration = 1600,
}: UseCountUpOptions): number {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [value, setValue] = useState(0)
  const frameRef = useRef<number | null>(null)

  useEffect(() => {
    if (!start || prefersReducedMotion) return

    const startTime = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      setValue(Math.round(end * easeOutExpo(progress)))
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick)
      }
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [start, prefersReducedMotion, end, duration])

  if (start && prefersReducedMotion) return end
  return value
}
