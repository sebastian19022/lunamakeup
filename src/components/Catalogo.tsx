import { useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { categoriasServicios } from '../data/servicios'
import { Reveal } from './Reveal'
import { BookButton } from './BookButton'
import { durState, easeInOutLuxe, easeOutLuxe } from '../lib/motion'

export function Catalogo() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const activeCategoria = categoriasServicios[active]

  function handleKeyDown(event: KeyboardEvent) {
    let nextIndex = active
    if (event.key === 'ArrowRight') nextIndex = (active + 1) % categoriasServicios.length
    else if (event.key === 'ArrowLeft') nextIndex = (active - 1 + categoriasServicios.length) % categoriasServicios.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = categoriasServicios.length - 1
    else return
    event.preventDefault()
    setActive(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section id="catalogo" className="bg-[#fbf8f7] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <span className="font-display text-sm italic text-[#9c5b4f]">Catálogo</span>
          <h2 className="mt-3 text-4xl text-[#121011] md:text-5xl">Cada servicio, a tu medida</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#3a2f2e]">
            Precios y duraciones reales, organizados por categoría. Elige la tuya.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div
            role="tablist"
            aria-label="Categorías de servicios"
            onKeyDown={handleKeyDown}
            className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] md:flex-wrap md:justify-center [&::-webkit-scrollbar]:hidden"
          >
            {categoriasServicios.map((categoria, index) => {
              const isActive = index === active
              return (
                <button
                  key={categoria.id}
                  ref={(el) => {
                    tabRefs.current[index] = el
                  }}
                  role="tab"
                  id={`tab-${categoria.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${categoria.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(index)}
                  className="relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold outline-none"
                >
                  {isActive && (
                    <motion.span
                      layoutId="tab-pill-bg"
                      className="absolute inset-0 rounded-full bg-[#121011]"
                      transition={{ duration: durState, ease: easeInOutLuxe }}
                    />
                  )}
                  <span
                    className="relative transition-colors"
                    style={{ transitionDuration: '450ms', color: isActive ? '#fbf8f7' : '#121011' }}
                  >
                    {categoria.etiqueta}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="relative mt-6 min-h-[20rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategoria.id}
              id={`panel-${activeCategoria.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeCategoria.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: durState, ease: easeOutLuxe }}
              className="divide-y divide-[#c4786a]/20 rounded-[var(--radius-signature)] border border-[#c4786a]/15 bg-white/60 px-6 py-2 shadow-[var(--shadow-soft)] md:px-10"
            >
              {activeCategoria.servicios.map((servicio) => (
                <div key={servicio.nombre} className="flex items-center justify-between gap-6 py-5">
                  <div>
                    <p className="font-body text-base font-semibold text-[#121011]">{servicio.nombre}</p>
                    <p className="mt-1 text-sm text-[#5a4f50]">{servicio.duracion}</p>
                  </div>
                  <p className="shrink-0 font-display text-xl text-[#9c5b4f] [font-variant-numeric:tabular-nums]">
                    {servicio.precio}
                  </p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal delay={0.15} className="mt-10">
          <div className="flex flex-col items-center gap-6 rounded-[var(--radius-signature)] bg-[linear-gradient(135deg,#ecd2ce_0%,#f6ebe9_100%)] p-8 text-center shadow-[var(--shadow-glow-primary)] md:flex-row md:justify-between md:text-left">
            <div>
              <span className="font-display text-sm italic text-[#9c5b4f]">Servicio insignia</span>
              <h3 className="mt-2 text-2xl text-[#121011] md:text-3xl">Micropigmentación y Neutralización</h3>
              <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#3a2f2e] md:mx-0">
                Cejas en polvo, lip blush y neutralización de tono con resultados naturales y duraderos. Cada
                rostro es distinto, por eso no manejamos un precio fijo: agenda tu valoración y lo definimos
                juntas.
              </p>
            </div>
            <BookButton variant="primary" label="Agenda tu valoración" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
