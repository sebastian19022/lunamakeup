import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Reveal } from './Reveal'

const fotos = [1, 2, 3, 4, 5, 6].map((n) => `assets/trabajos-loop/clienta-0${n}.jpeg`)

function Foto({ src, index }: { src: string; index: number }) {
  return (
    <div
      className="marquee-item h-72 w-52 shrink-0 overflow-hidden rounded-[var(--radius-signature)] sm:h-80 sm:w-60 md:h-96 md:w-72"
    >
      <img
        src={src}
        alt={`Resultado real de una clienta de LUNA Make-up Artist, foto ${index + 1}`}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
  )
}

export function TrabajosLoop() {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <section id="trabajos" className="grain relative overflow-hidden bg-[#121011] py-24 md:py-32">
      <Reveal className="mx-auto max-w-3xl px-5 text-center md:px-10">
        <span className="font-display text-sm italic text-[#d9a8a3]">Vitrina</span>
        <h2 className="mt-3 text-4xl text-[#fbf8f7] md:text-5xl">Resultados reales, clientas reales</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#d9c7c4]">
          Cada foto es un trabajo terminado, sin filtros que distorsionen el resultado. Así se ve salir de
          manos de Luna.
        </p>
      </Reveal>

      <div className="mt-14">
        {prefersReducedMotion ? (
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-5 px-5 sm:grid-cols-3 md:px-10">
            {fotos.map((src, index) => (
              <div
                key={src}
                className="aspect-[3/4] overflow-hidden rounded-[var(--radius-signature)]"
              >
                <img
                  src={src}
                  alt={`Resultado real de una clienta de LUNA Make-up Artist, foto ${index + 1}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-hidden">
            <div className="marquee-track">
              {[...fotos, ...fotos].map((src, index) => (
                <Foto key={`${src}-${index}`} src={src} index={index % fotos.length} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
