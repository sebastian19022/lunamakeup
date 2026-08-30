import { BookButton } from './BookButton'

export function Footer() {
  return (
    <footer className="bg-[#121011] px-5 py-14 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <div className="flex items-center gap-2 text-[#fbf8f7]">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#d9a8a3" aria-hidden="true">
            <path d="M14.5 2.5a9.5 9.5 0 1 0 7 15.9A11 11 0 0 1 14.5 2.5Z" />
          </svg>
          <span className="font-display text-xl tracking-wide">LUNA</span>
        </div>

        <a
          href="https://www.instagram.com/luna_ink_rd/"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-link font-body text-sm font-medium text-[#f1e6e4]"
        >
          @luna_ink_rd
        </a>

        <BookButton variant="primary" label="Agenda tu cita" className="!py-2.5 !px-4 !text-sm" />
      </div>

      <p className="mx-auto mt-10 max-w-6xl text-center text-xs text-[#5a4f50] md:text-left">
        © {new Date().getFullYear()} LUNA Make-up Artist. Santo Domingo, República Dominicana.
      </p>
    </footer>
  )
}
