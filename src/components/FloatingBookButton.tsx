import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { BookButton } from './BookButton'
import { durMicro, durReveal, easeOutLuxe } from '../lib/motion'

export function FloatingBookButton() {
  const [hideNearFooter, setHideNearFooter] = useState(false)

  useEffect(() => {
    const footer = document.querySelector('footer')
    if (!footer) return
    const observer = new IntersectionObserver(([entry]) => setHideNearFooter(entry.isIntersecting), {
      rootMargin: '0px 0px -10% 0px',
    })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {!hideNearFooter && (
        <motion.div
          className="fixed inset-x-4 bottom-4 z-40 flex justify-center md:hidden"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16, transition: { duration: durMicro, ease: easeOutLuxe } }}
          transition={{ duration: durReveal, ease: easeOutLuxe, delay: 1.2 }}
        >
          <BookButton variant="primary" label="Agenda tu cita aquí" className="w-full justify-center !py-4" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
