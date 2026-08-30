import { BookButton } from './BookButton'

const navLinks = [
  { href: '#sobre-luna', label: 'Sobre Luna' },
  { href: '#catalogo', label: 'Servicios' },
  { href: '#trabajos', label: 'Trabajos' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#ubicacion', label: 'Ubicación' },
]

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#121011]/55 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-10">
        <a href="#inicio" className="flex items-center gap-2 text-[#fbf8f7]">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#d9a8a3" aria-hidden="true">
            <path d="M14.5 2.5a9.5 9.5 0 1 0 7 15.9A11 11 0 0 1 14.5 2.5Z" />
          </svg>
          <span className="font-display text-xl tracking-wide">LUNA</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link font-body text-sm font-medium text-[#f1e6e4]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <BookButton variant="dark" label="Agenda tu cita" className="hidden !py-2.5 !px-4 !text-sm md:inline-flex" />

        <a
          href="#catalogo"
          className="font-body text-sm font-semibold text-[#f1e6e4] underline underline-offset-4 md:hidden"
        >
          Servicios
        </a>
      </div>
    </header>
  )
}
