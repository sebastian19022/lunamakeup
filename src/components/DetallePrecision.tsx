import { useRef } from 'react'
import { motion, useTransform } from 'motion/react'
import { useMouseParallax } from '../hooks/useMouseParallax'
import { Reveal } from './Reveal'
import { easeOutLuxe } from '../lib/motion'

export function DetallePrecision() {
  const sectionRef = useRef<HTMLElement>(null)
  const { x, y } = useMouseParallax(sectionRef)
  const image1X = useTransform(x, (v) => v * 14)
  const image1Y = useTransform(y, (v) => v * 10)
  const image2X = useTransform(x, (v) => v * -18)
  const image2Y = useTransform(y, (v) => v * -12)

  return (
    <section
      ref={sectionRef}
      className="grain relative overflow-hidden bg-[linear-gradient(150deg,#ecd2ce_0%,#d9a8a3_55%,#c4786a_100%)] px-5 py-24 md:px-10 md:py-32"
    >
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="font-display text-sm italic text-[#121011]">Habilidad técnica</span>
        <h2 className="mt-3 text-4xl text-[#121011] md:text-5xl">El detalle que se nota de cerca</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#121011]">
          Tintado, pestañas por grupito y lip blush: técnicas de precisión que se aprecian mejor de cerca,
          porque ahí es donde realmente se nota la diferencia.
        </p>
      </Reveal>

      <div className="relative mx-auto mt-16 grid max-w-5xl gap-10 md:grid-cols-2 md:gap-8">
        <motion.figure
          style={{ x: image1X, y: image1Y }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: easeOutLuxe }}
          className="overflow-hidden rounded-[var(--radius-signature)] shadow-[var(--shadow-deep)] ring-1 ring-white/40"
        >
          <img
            src="assets/portafolio-detalle/detalle-cejas-pestanas.jpeg"
            alt="Cerca de cejas con tintado y pestañas aplicadas por grupito, con detalle ampliado de la ceja"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <figcaption className="bg-[#121011] px-6 py-4 text-sm text-[#f1e0dc]">
            Cejas — tintado + pestañas por grupito
          </figcaption>
        </motion.figure>

        <motion.figure
          style={{ x: image2X, y: image2Y }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: easeOutLuxe, delay: 0.15 }}
          className="overflow-hidden rounded-[var(--radius-signature-inv)] shadow-[var(--shadow-deep)] ring-1 ring-white/40 md:mt-14"
        >
          <img
            src="assets/portafolio-detalle/detalle-labios.jpeg"
            alt="Cerca de labios con lip blush recién aplicado, con detalle ampliado del color"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <figcaption className="bg-[#121011] px-6 py-4 text-sm text-[#f1e0dc]">
            Labios — lip blush con color propio
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
