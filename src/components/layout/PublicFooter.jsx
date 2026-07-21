import { Link } from 'react-router-dom';

const FOOTER_LINKS = [
  { label: 'Privacidad', path: '/privacidad' },
  { label: 'Términos de Uso', path: '/terminos' },
  { label: 'Contacto', path: '/contacto' },
  { label: 'Transparencia', path: '/transparencia' },
];

export default function PublicFooter() {
  return (
    <footer className="bg-[var(--color-bg-secondary)] border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-start md:justify-between gap-6 px-6 py-10">
        <div>
          <p className="font-bold text-lg text-[var(--color-primary)] mb-2">IGP Universidad</p>
          <p className="text-sm text-[var(--color-text-secondary)] max-w-md">
            © 2026 Universidad Nacional del Altiplano - Instituto de Gestión de Proyectos (IGP).
            Todos los derechos reservados.
          </p>
        </div>
        <nav className="flex flex-wrap gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.path} to={link.path} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-[var(--color-border)] py-3 text-center">
        <p className="text-xs text-[var(--color-text-secondary)] tracking-wide">
          SUB UNIDAD DE PLATAFORMA DE INVESTIGACIÓN Y DESARROLLO
        </p>
      </div>
    </footer>
  );
}
