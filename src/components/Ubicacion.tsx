import { Reveal } from './Reveal'

export function Ubicacion() {
  return (
    <section id="ubicacion" className="bg-[#fbf8f7] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
        <Reveal className="flex flex-col justify-center">
          <span className="font-display text-sm italic text-[#9c5b4f]">Visítanos</span>
          <h2 className="mt-3 text-4xl text-[#121011] md:text-5xl">Santo Domingo, República Dominicana</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#3a2f2e]">
            Trabajamos con cita previa para dedicarle a cada clienta el tiempo que merece. Agenda en línea y
            respondemos rápido por Instagram si tienes alguna duda antes de tu visita.
          </p>
          <a
            href="https://www.instagram.com/luna_ink_rd/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link mt-6 inline-block w-fit font-body text-base font-semibold text-[#121011]"
          >
            Escríbenos por Instagram
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-[var(--radius-signature)] p-1.5 shadow-[var(--shadow-glow-primary)] ring-1 ring-[#c4786a]/25">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--radius-signature)-6px)]">
              <iframe
                title="Ubicación de LUNA Make-up Artist en Santo Domingo"
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3783.039878014439!2d-69.91117492480817!3d18.527099982567687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTjCsDMxJzM3LjYiTiA2OcKwNTQnMzEuMCJX!5e0!3m2!1ses-419!2sdo!4v1788127580849!5m2!1ses-419!2sdo"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
