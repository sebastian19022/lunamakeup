import { Reveal } from './Reveal'
import { BookButton } from './BookButton'

export function CTAFinal() {
  return (
    <section className="relative overflow-hidden bg-[#121011] px-5 py-28 text-center md:px-10 md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,168,163,0.22),transparent_70%)] blur-3xl" />

      <Reveal className="relative mx-auto max-w-2xl">
        <h2 className="text-5xl text-[#d9a8a3] md:text-6xl">El espejo te va a sorprender</h2>
        <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-[#e8d5d2]">
          Agenda tu cita y déjame el resto en mis manos — literalmente.
        </p>
        <div className="mt-10 flex justify-center">
          <BookButton variant="primary" />
        </div>
      </Reveal>
    </section>
  )
}
