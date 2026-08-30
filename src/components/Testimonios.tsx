import { motion } from 'motion/react'
import { testimonios } from '../data/testimonios'
import { Reveal } from './Reveal'
import { durReveal, easeOutLuxe } from '../lib/motion'

function iniciales(nombre: string) {
  return nombre
    .split(' ')
    .map((palabra) => palabra[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function Testimonios() {
  return (
    <section id="testimonios" className="bg-[#fbf8f7] px-5 py-24 md:px-10 md:py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="font-display text-sm italic text-[#9c5b4f]">Voces reales</span>
        <h2 className="mt-3 text-4xl text-[#121011] md:text-5xl">Lo que dicen quienes ya pasaron por aquí</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#3a2f2e]">
          Comentarios reales, tomados tal cual de Instagram.
        </p>
      </Reveal>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
        className="mx-auto mt-14 grid max-w-4xl items-start gap-6 md:grid-cols-2"
      >
        {testimonios.map((testimonio) => (
          <motion.figure
            key={testimonio.texto}
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0, transition: { duration: durReveal, ease: easeOutLuxe } },
            }}
            className="rounded-[var(--radius-signature)] bg-white p-8 shadow-[var(--shadow-soft)]"
          >
            <span className="font-display text-5xl leading-none text-[#d9a8a3]" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote className="mt-2 text-lg leading-relaxed text-[#121011]">
              {testimonio.texto}
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#d9a8a3,#9c5b4f)] font-display text-sm text-[#fbf8f7]">
                  {iniciales(testimonio.nombre)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#121011]">{testimonio.nombre}</p>
                  <p className="text-xs text-[#5a4f50]">
                    {testimonio.usuario ? `@${testimonio.usuario}` : 'Instagram'}
                    {testimonio.tiempo ? ` · ${testimonio.tiempo}` : ''}
                  </p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 whitespace-nowrap text-xs text-[#9c5b4f]">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                  <path d="M12 21s-6.7-4.35-9.33-8.2C.86 10.1 1.4 6.6 4.2 5.1c2.28-1.22 4.9-.42 6.3 1.4l1.5 1.9 1.5-1.9c1.4-1.82 4.02-2.62 6.3-1.4 2.8 1.5 3.34 5 1.53 7.7C18.7 16.65 12 21 12 21Z" />
                </svg>
                Le gustó a Luna
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  )
}
