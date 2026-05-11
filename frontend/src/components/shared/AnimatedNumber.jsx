import { useEffect, useRef, useState } from 'react'

/**
 * Counts from 0 to `value` over `duration` ms using requestAnimationFrame.
 * Renders the result formatted by the optional `format` function.
 */
export default function AnimatedNumber({ value, duration = 800, format = (v) => v, className = '' }) {
  const [display, setDisplay] = useState(0)
  const rafRef   = useRef(null)
  const startRef = useRef(null)
  const fromRef  = useRef(0)

  useEffect(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    fromRef.current  = display
    startRef.current = null

    const target = parseFloat(value) || 0

    const step = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp
      const elapsed  = timestamp - startRef.current
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(fromRef.current + (target - fromRef.current) * eased)
      if (progress < 1) rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [value, duration]) // eslint-disable-line react-hooks/exhaustive-deps

  return <span className={className}>{format(display)}</span>
}
