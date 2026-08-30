import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { durReveal, easeOutLuxe } from '../lib/motion'

const MotionDiv = motion.div
const MotionSpan = motion.span

type RevealProps = {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'span'
}

/** Un único momento orquestado de entrada por sección al hacer scroll. */
export function Reveal({ children, delay = 0, y = 36, className, as = 'div' }: RevealProps) {
  const Component = as === 'span' ? MotionSpan : MotionDiv
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: durReveal, ease: easeOutLuxe, delay }}
    >
      {children}
    </Component>
  )
}
