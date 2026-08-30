import { motion } from 'motion/react'
import { Reveal } from './Reveal'
import { durReveal, easeOutLuxe } from '../lib/motion'

const stats = [
  { numero: '1,428', etiqueta: 'seguidoras en Instagram, construidas trabajo a trabajo' },
  { numero: '75', etiqueta: 'trabajos compartidos y documentados en @luna_ink_rd' },
  { numero: '5', etiqueta: 'especialidades bajo una misma mano: maquillaje, micropigmentación, cejas y pestañas, depilación con cera y peinado' },
]

export function SobreLuna() {
  return (
    <section id="sobre-luna" className="bg-[#fbf8f7] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2 md:gap-12">
        <Reveal>
          <span className="font-display text-sm italic text-[#9c5b4f]">La artista detrás del trazo</span>
          <h2 className="mt-3 text-4xl text-[#121011] md:text-5xl">Sobre Luna</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#3a2f2e]">
            Maquilladora especializada en micropigmentación y neutralización, con un portafolio que también
            cubre depilación con cera, pestañas y peinado. Cada cita es un espacio de confianza: no se trata
            solo de la técnica, sino de que salgas sintiéndote exactamente como querías verte.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-[#3a2f2e]">
            Ese cuidado por el detalle es lo que sus clientas repiten una y otra vez — un trato cercano, sin
            prisa, pensado para que cada resultado se sienta natural y a la altura de lo que soñaste.
          </p>
          <a
            href="https://www.instagram.com/luna_ink_rd/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link mt-8 inline-block font-body text-base font-semibold text-[#121011]"
          >
            @luna_ink_rd en Instagram
          </a>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
          className="flex flex-col divide-y divide-[#c4786a]/20"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.numero}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: durReveal, ease: easeOutLuxe } },
              }}
              className="flex items-baseline gap-6 py-7 first:pt-0 last:pb-0"
            >
              <span className="font-display text-6xl text-[#c4786a] md:text-7xl">{stat.numero}</span>
              <span className="max-w-[16rem] text-sm leading-relaxed text-[#5a4f50]">{stat.etiqueta}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
