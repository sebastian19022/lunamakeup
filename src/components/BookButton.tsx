import { motion } from 'motion/react'
import { enlaceAgenda } from '../data/servicios'
import { durMicro, easeOutLuxe } from '../lib/motion'

type BookButtonProps = {
  variant?: 'dark' | 'primary' | 'outline'
  label?: string
  className?: string
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M14.5 2.5a9.5 9.5 0 1 0 7 15.9A11 11 0 0 1 14.5 2.5Z" />
    </svg>
  )
}

export function BookButton({ variant = 'primary', label = 'Agenda tu cita aquí', className }: BookButtonProps) {
  return (
    <motion.a
      href={enlaceAgenda}
      target="_blank"
      rel="noopener noreferrer"
      className={`book-btn${className ? ` ${className}` : ''}`}
      data-variant={variant}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: durMicro, ease: easeOutLuxe }}
    >
      <MoonIcon />
      <span>{label}</span>
    </motion.a>
  )
}
