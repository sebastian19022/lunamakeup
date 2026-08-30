// Curvas y duraciones compartidas — dirección "Emil Kowalski" adaptada a una
// landing de lujo: todo dura más que el default de una librería de componentes.
export const easeOutLuxe = [0.16, 1, 0.3, 1] as const
export const easeInOutLuxe = [0.77, 0, 0.175, 1] as const
export const easeSoft = [0.22, 1, 0.36, 1] as const

export const durMicro = 0.45
export const durState = 0.65
export const durReveal = 1.05
export const durHero = 2.2

export const revealUp = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: durReveal, ease: easeOutLuxe },
  },
}

export const revealFade = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: durReveal, ease: easeSoft },
  },
}

export function stagger(delayChildren = 0, staggerChildren = 0.12) {
  return {
    hidden: {},
    show: {
      transition: { delayChildren, staggerChildren },
    },
  }
}
