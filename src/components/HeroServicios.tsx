import { useRef } from 'react'
import { motion, useTransform } from 'motion/react'
import { useMouseParallax } from '../hooks/useMouseParallax'
import { BookButton } from './BookButton'
import { Reveal } from './Reveal'
import { easeOutLuxe } from '../lib/motion'

export function HeroServicios() {
  const sectionRef = useRef<HTMLElement>(null)
  const { x, y } = useMouseParallax(sectionRef)
  const imageX = useTransform(x, (v) => v * 22)
  const imageY = useTransform(y, (v) => v * 14)
  const glowX = useTransform(x, (v) => v * -30)
  const glowY = useTransform(y, (v) => v * -30)

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="grain relative flex min-h-dvh flex-col overflow-hidden bg-[linear-gradient(200deg,#c4786a_0%,#9c5b4f_50%,#121011_100%)] px-5 pt-28 md:px-10"
    >
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none absolute -right-20 top-[-8rem] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(217,168,163,0.35),transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col-reverse items-center gap-10 pb-10 md:flex-row md:items-end md:justify-between md:gap-6 md:pb-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: easeOutLuxe }}
          style={{ x: imageX, y: imageY }}
          className="relative w-full max-w-sm md:w-[28rem] md:self-stretch lg:w-[34rem]"
        >
          <div className="absolute bottom-2 left-1/2 h-10 w-52 -translate-x-1/2 rounded-full bg-black/40 blur-2xl" />
          <img
            src="assets/hero/hero-servicios.png"
            alt="Luna de brazos cruzados, con uniforme negro de la marca, mirada segura y profesional"
            className="relative h-[52vh] w-full object-contain object-bottom drop-shadow-2xl md:h-full"
          />
        </motion.div>

        <div className="relative max-w-lg pb-8 md:pb-24">
          <div className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 rounded-[4rem] bg-[radial-gradient(ellipse_at_center,rgba(18,16,17,0.5),transparent_72%)] blur-2xl" />
          <Reveal className="text-center md:text-left">
            <h2 className="text-4xl text-[#fbf8f7] md:text-5xl">Tu cita, a un clic de distancia</h2>
            <p className="mt-6 text-lg leading-relaxed text-[#f1e0dc]">
              Cuéntame qué buscas — desde un maquillaje social hasta tu sesión de micropigmentación — y
              encontramos juntas el espacio perfecto en la agenda.
            </p>
            <div className="mt-9 flex justify-center md:justify-start">
              <BookButton variant="dark" className="ring-1 ring-white/15" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
