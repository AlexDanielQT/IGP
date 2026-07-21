import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ThemeSwitcher from '../ui/ThemeSwitcher';

const NAV_LINKS = [
  { label: 'Inicio', path: '/' },
  { label: 'Investigación', path: '/investigacion' },
  { label: 'Proyectos', path: '/proyectos' },
  { label: 'Normativa', path: '/normativa' },
];

export default function PublicNavbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const isRegisterPage = pathname === '/register';

  const secondary = isRegisterPage
    ? { label: 'Iniciar Sesión', path: '/login' }
    : { label: 'Registrarse', path: '/register' };
  const primary = isRegisterPage
    ? { label: 'Registrarse', path: '/register' }
    : { label: 'Iniciar Sesión', path: '/login' };

  const closeMenu = () => setMenuOpen(false);

  const navLinkClass = (path) =>
    `text-sm font-medium whitespace-nowrap border-b-2 pb-1 transition-colors ${
      pathname === path
        ? 'text-[var(--color-primary)] border-[var(--color-accent)]'
        : 'text-[var(--color-text)] border-transparent hover:text-[var(--color-primary)] hover:border-[var(--color-border)]'
    }`;

  return (
    <header className="w-full border-b border-[var(--color-border)] bg-[var(--color-bg)] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 py-4">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2.5 shrink-0">
          <img src="/images/logo-una.png" alt="Escudo UNA Puno" className="h-9 w-9" />
          <span className="font-display font-semibold text-lg text-[var(--color-primary)] whitespace-nowrap">
            IGP Universidad
          </span>
        </Link>

        {/* Nav desktop — visible desde lg (1024px); a md ya no entraba cómodo */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link key={link.path} to={link.path} className={navLinkClass(link.path)}>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Zona derecha — desktop */}
        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <ThemeSwitcher />
          <span className="h-5 w-px bg-[var(--color-border)]" aria-hidden="true" />
          <Link
            to={secondary.path}
            className="whitespace-nowrap text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-primary)]"
          >
            {secondary.label}
          </Link>
          <Link
            to={primary.path}
            className="whitespace-nowrap bg-[var(--color-primary)] text-[var(--color-primary-text)] text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          >
            {primary.label}
          </Link>
        </div>

        {/* Zona derecha — mobile/tablet. El switcher de tema queda siempre
            visible: es un control de accesibilidad, no debe esconderse. */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <ThemeSwitcher />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-text)]
              focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Panel mobile desplegable */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          className="lg:hidden border-t border-[var(--color-border)] bg-[var(--color-bg)] px-4 sm:px-6 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={`min-h-[44px] flex items-center text-sm font-medium rounded-md px-2 transition-colors ${
                pathname === link.path
                  ? 'text-[var(--color-primary)] bg-[var(--color-bg-secondary)]'
                  : 'text-[var(--color-text)] hover:text-[var(--color-primary)] hover:bg-[var(--color-bg-secondary)]'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <hr className="border-[var(--color-border)] my-2" />

          <Link
            to={secondary.path}
            onClick={closeMenu}
            className="min-h-[44px] flex items-center text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-primary)] px-2"
          >
            {secondary.label}
          </Link>
          <Link
            to={primary.path}
            onClick={closeMenu}
            className="min-h-[44px] flex items-center justify-center bg-[var(--color-primary)] text-[var(--color-primary-text)] text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90 mt-1"
          >
            {primary.label}
          </Link>
        </nav>
      )}
    </header>
  );
}
