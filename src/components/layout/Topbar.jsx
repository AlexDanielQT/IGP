import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Bell, ChevronDown, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ThemeSwitcher from '../ui/ThemeSwitcher';

const ROLE_TITLES = { tesista: 'Portal Estudiante', asesor: 'Portal Asesor', jurado: 'Portal Jurado' };
const ROLE_LABELS = { tesista: 'Tesista', asesor: 'Asesor', jurado: 'Jurado' };

export default function Topbar({ onOpenSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const initials = user?.nombre ? user.nombre.slice(0, 2).toUpperCase() : '??';

  // Patrón "disclosure": cierra al hacer click afuera o presionar Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    const onKeyDown = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 px-4 sm:px-6 py-3
      border-b border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Abrir menú de navegación"
          className="lg:hidden min-h-[40px] min-w-[40px] flex items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-text)]
            focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
        >
          <Menu size={18} aria-hidden="true" />
        </button>
        <h1 className="font-display font-semibold text-[var(--color-text)] text-lg truncate hidden sm:block">
          {ROLE_TITLES[user?.rol] ?? 'Portal IGP'}
        </h1>
      </div>

      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <ThemeSwitcher />

        <button
          type="button"
          aria-label="Notificaciones"
          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]
            focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
        >
          <Bell size={18} aria-hidden="true" />
        </button>

        {/* Menú de usuario — antes era un div decorativo, ahora abre "Cerrar sesión" */}
        <div ref={menuRef} className="relative pl-2 sm:pl-3 border-l border-[var(--color-border)]">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-haspopup="true"
            aria-expanded={menuOpen}
            aria-label="Abrir menú de usuario"
            className="flex items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-[var(--color-bg-secondary)] transition-colors
              focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
          >
            <div className="h-8 w-8 rounded-full bg-[var(--color-primary)] text-[var(--color-primary-text)] flex items-center justify-center text-xs font-semibold shrink-0">
              {initials}
            </div>
            <div className="hidden sm:block leading-tight text-left">
              <p className="text-sm font-medium text-[var(--color-text)]">{user?.nombre}</p>
              <p className="text-xs text-[var(--color-text-secondary)]">{ROLE_LABELS[user?.rol]}</p>
            </div>
            <ChevronDown
              size={14}
              className={`text-[var(--color-text-secondary)] transition-transform hidden sm:block ${menuOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-52 rounded-xl border border-[var(--color-border)]
                bg-[var(--color-bg)] shadow-lg overflow-hidden z-50 py-1"
            >
              <div className="px-3 py-2 border-b border-[var(--color-border)] sm:hidden">
                <p className="text-sm font-medium text-[var(--color-text)] truncate">{user?.nombre}</p>
                <p className="text-xs text-[var(--color-text-secondary)]">{ROLE_LABELS[user?.rol]}</p>
              </div>
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2.5 text-left text-sm font-medium text-[var(--color-error)] hover:bg-[var(--color-error-bg)] transition-colors"
              >
                <LogOut size={16} aria-hidden="true" />
                Cerrar sesión
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
