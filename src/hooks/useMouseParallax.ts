import { useEffect, type RefObject } from 'react'
import { useMotionValue, useSpring } from 'motion/react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Devuelve dos motion values (x, y) suavizados con spring, normalizados en
 * [-0.5, 0.5] según la posición del mouse dentro del elemento referenciado.
 * Se desactiva por completo si el usuario prefiere movimiento reducido.
 */
export function useMouseParallax(ref: RefObject<HTMLElement | null>) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const prefersReducedMotion = usePrefersReducedMotion()

  const x = useSpring(rawX, { stiffness: 60, damping: 18, mass: 0.6 })
  const y = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.6 })

  useEffect(() => {
    if (prefersReducedMotion) {
      rawX.set(0)
      rawY.set(0)
      return
    }

    const node = ref.current
    if (!node) return

    function handlePointerMove(event: PointerEvent) {
      const bounds = node!.getBoundingClientRect()
      const relX = (event.clientX - bounds.left) / bounds.width - 0.5
      const relY = (event.clientY - bounds.top) / bounds.height - 0.5
      rawX.set(relX)
      rawY.set(relY)
    }

    function handlePointerLeave() {
      rawX.set(0)
      rawY.set(0)
    }

    node.addEventListener('pointermove', handlePointerMove)
    node.addEventListener('pointerleave', handlePointerLeave)
    return () => {
      node.removeEventListener('pointermove', handlePointerMove)
      node.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [ref, rawX, rawY, prefersReducedMotion])

  return { x, y }
}
