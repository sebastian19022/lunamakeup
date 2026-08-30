import { useRef } from 'react'
import { motion, useTransform } from 'motion/react'
import { useMouseParallax } from '../hooks/useMouseParallax'
import { easeOutLuxe } from '../lib/motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.25 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOutLuxe } },
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { x, y } = useMouseParallax(sectionRef)

  const glowBackX = useTransform(x, (v) => v * -40)
  const glowBackY = useTransform(y, (v) => v * -40)
  const glowFrontX = useTransform(x, (v) => v * 30)
  const glowFrontY = useTransform(y, (v) => v * 30)
  const imageX = useTransform(x, (v) => v * 26)
  const imageY = useTransform(y, (v) => v * 18)
  const textX = useTransform(x, (v) => v * -10)
  const textY = useTransform(y, (v) => v * -6)

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="grain relative flex min-h-dvh flex-col overflow-hidden bg-[linear-gradient(160deg,#e6bdb8_0%,#d9a8a3_38%,#c4786a_78%,#a15f53_100%)]"
    >
      <motion.div
        style={{ x: glowBackX, y: glowBackY }}
        className="pointer-events-none absolute -left-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.45),transparent_70%)] blur-3xl"
      />
      <motion.div
        style={{ x: glowFrontX, y: glowFrontY }}
        className="pointer-events-none absolute bottom-[-10rem] right-[-6rem] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(18,16,17,0.35),transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col-reverse items-center px-5 pb-10 pt-28 md:flex-row md:items-end md:justify-between md:px-10 md:pb-0">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{ x: textX, y: textY }}
          className="relative w-full max-w-xl pb-8 text-center md:pb-24 md:text-left"
        >
          <div className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 rounded-[4rem] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.55),transparent_72%)] blur-2xl md:-inset-x-14" />

          <motion.div variants={item}>
            <h1 className="font-display text-[4.2rem] leading-[0.9] text-[#121011] sm:text-8xl md:text-[7rem]">
              LUNA
            </h1>
            <p className="mt-2 font-body text-xs font-semibold tracking-[0.35em] text-[#3a2f2e]">
              MAKE-UP ARTIST
            </p>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-8 font-display text-2xl italic leading-snug text-[#121011] md:text-3xl"
          >
            Precisión en cada trazo, transformación en cada mirada.
          </motion.p>

          <motion.p variants={item} className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[#3a2f2e] md:mx-0">
            Especialista en micropigmentación, maquillaje y belleza integral en Santo Domingo — la técnica de
            una artista, el trato cálido de quien te conoce.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex justify-center md:justify-start">
            <a href="#catalogo" className="nav-link font-body text-base font-semibold text-[#121011]">
              Ver servicios
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.4, ease: easeOutLuxe, delay: 0.3 }}
          style={{ x: imageX, y: imageY }}
          className="relative w-full max-w-[22rem] md:max-w-none md:w-[28rem] md:self-stretch lg:w-[32rem]"
        >
          <div className="absolute bottom-2 left-1/2 h-10 w-56 -translate-x-1/2 rounded-full bg-black/25 blur-2xl" />
          <img
            src="assets/hero/hero-principal.png"
            alt="Luna, especialista en micropigmentación, sosteniendo el dermógrafo con guante negro y uniforme de la marca"
            className="relative h-[52vh] w-full object-contain object-bottom drop-shadow-2xl md:h-full"
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="pointer-events-none absolute inset-x-0 bottom-6 z-20 mx-auto hidden text-center md:block"
      >
        <span className="font-body text-[11px] font-semibold tracking-[0.3em] text-[#121011]/60">
          DESLIZA
        </span>
      </motion.div>
    </section>
  )
}
