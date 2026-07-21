import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, X, CheckCircle2, Circle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useThesis } from '../../context/ThesisContext';

const MENUS = {
  tesista: [{ label: 'Dashboard', path: '/tesista/dashboard', icon: LayoutDashboard }],
  asesor: [{ label: 'Mis tesistas', path: '/asesor/dashboard', icon: LayoutDashboard }],
  jurado: [{ label: 'Mis proyectos', path: '/jurado/dashboard', icon: LayoutDashboard }],
};

const ETAPAS_VISIBLES_COLAPSADO = 3;

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { etapas, etapaActual, porcentaje } = useThesis();
  const [verTodas, setVerTodas] = useState(false);
  const items = user ? MENUS[user.rol] ?? [] : [];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const inicioVentana = Math.max(0, etapaActual - 2);
  const etapasAMostrar = verTodas ? etapas : etapas.slice(inicioVentana, inicioVentana + ETAPAS_VISIBLES_COLAPSADO);

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onClose} aria-hidden="true" />}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 shrink-0 flex flex-col
          bg-[var(--color-bg)] border-r border-[var(--color-border)]
          transform transition-transform duration-200 lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between gap-2 px-5 py-4 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src="/images/logo-una.png" alt="Escudo UNA Puno" className="h-8 w-8 shrink-0" />
            <span className="font-display font-semibold text-[var(--color-primary)] truncate">IGP Universidad</span>
          </div>
          <button
            type="button" onClick={onClose} aria-label="Cerrar menú"
            className="lg:hidden min-h-[36px] min-w-[36px] flex items-center justify-center rounded-md text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col">
          <nav className="px-3 py-4 flex flex-col gap-1">
            {items.map(({ label, path, icon: Icon }) => (
              <NavLink
                key={path} to={path} onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 min-h-[44px] px-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--color-bg-secondary)] text-[var(--color-primary)] border-l-2 border-[var(--color-primary)]'
                      : 'text-[var(--color-text)] hover:bg-[var(--color-bg-secondary)]'
                  }`
                }
              >
                <Icon size={18} aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Progreso de tesis — Heurística 1 (visibilidad del estado) y H6
              (reconocimiento antes que recuerdo). Solo para el rol tesista. */}
          {user?.rol === 'tesista' && (
            <div className="px-4 py-3 border-t border-[var(--color-border)]">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">
                  Progreso de tesis
                </p>
                <span className="text-xs font-semibold text-[var(--color-primary)]">{porcentaje}%</span>
              </div>
              <p className="text-xs text-[var(--color-text-secondary)] mb-3">
                Etapa {etapaActual} de {etapas.length}
              </p>

              <div className="h-1.5 rounded-full bg-[var(--color-bg-secondary)] mb-4 overflow-hidden">
                <div className="h-full bg-[var(--color-primary)] transition-all" style={{ width: `${porcentaje}%` }} />
              </div>

              <ul className="flex flex-col gap-2 mb-2">
                {etapasAMostrar.map((etapa) => {
                  const esActual = etapa.id === etapaActual;
                  return (
                    <li key={etapa.id} className="flex items-start gap-2">
                      {etapa.completada ? (
                        <CheckCircle2 size={16} className="text-[var(--color-success)] shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Circle size={16} className={`shrink-0 mt-0.5 ${esActual ? 'text-[var(--color-primary)]' : 'text-[var(--color-border)]'}`} aria-hidden="true" />
                      )}
                      <span className={`text-sm leading-snug ${esActual ? 'font-semibold text-[var(--color-text)]' : 'text-[var(--color-text-secondary)]'}`}>
                        {etapa.nombre}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <button
                type="button" onClick={() => setVerTodas((v) => !v)}
                className="text-xs font-medium text-[var(--color-primary)] hover:underline
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] rounded"
              >
                {verTodas ? 'Ver menos' : 'Ver todas las etapas'}
              </button>
            </div>
          )}
        </div>

        <div className="border-t border-[var(--color-border)] px-3 py-4">
          <button
            type="button" onClick={handleLogout}
            className="w-full flex items-center gap-3 min-h-[44px] px-3 rounded-lg text-sm font-medium text-[var(--color-error)] hover:bg-[var(--color-error-bg)] transition-colors"
          >
            <LogOut size={18} aria-hidden="true" />
            Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  );
}
