#!/usr/bin/env bash
# Ejecutar desde la raíz del proyecto (igp-frontend) con:
#   bash setup_tesista_dashboard.sh
# Funciona aunque tu shell interactivo sea fish: este comando invoca bash
# directamente para interpretar el script, no depende de tu shell por defecto.
set -e

mkdir -p src/components/layout
mkdir -p src/pages/tesista

# ---------------------------------------------------------------------------
# Sidebar.jsx
# ---------------------------------------------------------------------------
cat > src/components/layout/Sidebar.jsx << 'SIDEBAR_EOF'
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const MENUS = {
  tesista: [{ label: 'Dashboard', path: '/tesista/dashboard', icon: LayoutDashboard }],
  asesor: [{ label: 'Mis tesistas', path: '/asesor/dashboard', icon: LayoutDashboard }],
  jurado: [{ label: 'Mis proyectos', path: '/jurado/dashboard', icon: LayoutDashboard }],
};

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const items = user ? MENUS[user.rol] ?? [] : [];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Overlay — solo mobile/tablet, cierra el drawer al tocar afuera */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 shrink-0 flex flex-col
          bg-[var(--color-bg)] border-r border-[var(--color-border)]
          transform transition-transform duration-200 lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between gap-2 px-5 py-4 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src="/images/logo-una.png" alt="Escudo UNA Puno" className="h-8 w-8 shrink-0" />
            <span className="font-display font-semibold text-[var(--color-primary)] truncate">
              IGP Universidad
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="lg:hidden min-h-[36px] min-w-[36px] flex items-center justify-center rounded-md text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1">
          {items.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={onClose}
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

        <div className="border-t border-[var(--color-border)] px-3 py-4">
          <button
            type="button"
            onClick={handleLogout}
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
SIDEBAR_EOF

# ---------------------------------------------------------------------------
# Topbar.jsx
# ---------------------------------------------------------------------------
cat > src/components/layout/Topbar.jsx << 'TOPBAR_EOF'
import { Menu, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ThemeSwitcher from '../ui/ThemeSwitcher';

const ROLE_LABELS = {
  tesista: 'Tesista',
  asesor: 'Asesor',
  jurado: 'Jurado',
};

export default function Topbar({ onOpenSidebar }) {
  const { user } = useAuth();
  const initials = user?.nombre ? user.nombre.slice(0, 2).toUpperCase() : '??';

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
          Portal Estudiante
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
        <div className="flex items-center gap-2 pl-2 sm:pl-3 border-l border-[var(--color-border)]">
          <div className="h-8 w-8 rounded-full bg-[var(--color-primary)] text-[var(--color-primary-text)] flex items-center justify-center text-xs font-semibold shrink-0">
            {initials}
          </div>
          <div className="hidden sm:block leading-tight">
            <p className="text-sm font-medium text-[var(--color-text)]">{user?.nombre}</p>
            <p className="text-xs text-[var(--color-text-secondary)]">{ROLE_LABELS[user?.rol]}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
TOPBAR_EOF

# ---------------------------------------------------------------------------
# MainLayout.jsx
# ---------------------------------------------------------------------------
cat > src/components/layout/MainLayout.jsx << 'LAYOUT_EOF'
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--color-bg-secondary)] text-[var(--color-text)]">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-col flex-1 min-w-0">
        <Topbar onOpenSidebar={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
LAYOUT_EOF

# ---------------------------------------------------------------------------
# pages/tesista/Dashboard.jsx
# ---------------------------------------------------------------------------
cat > src/pages/tesista/Dashboard.jsx << 'DASHBOARD_EOF'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Rocket, FileText, Users2, FolderOpen, Calendar, HelpCircle, Bell,
  ChevronRight, CheckCircle2, Circle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useThesis } from '../../context/ThesisContext';

const TABS = [
  { id: 'general', label: 'Vista general' },
  { id: 'calendario', label: 'Calendario de sustentaciones' },
  { id: 'faq', label: 'Preguntas frecuentes' },
  { id: 'documentos', label: 'Documentos' },
  { id: 'notificaciones', label: 'Notificaciones' },
];

// Datos de proyecto — mock mientras no hay backend conectado.
const PROYECTO_MOCK = {
  codigo: '—',
  diasEnProceso: 0,
  estado: 'No iniciado',
  carrera: 'Ingeniería de Sistemas',
};

export default function Dashboard() {
  const { user } = useAuth();
  const { etapas, etapaActual, porcentaje, completarEtapa } = useThesis();
  const [activeTab, setActiveTab] = useState('general');

  const proyectoIniciado = etapas.some((e) => e.completada);
  const etapasVisibles = etapas.slice(0, 3);

  return (
    <div className="grid lg:grid-cols-[280px_1fr] gap-6">
      {/* Panel de progreso */}
      <aside className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl p-5 h-fit">
        <p className="text-xs font-semibold tracking-wide text-[var(--color-text-secondary)] mb-1">
          PROGRESO DE TESIS
        </p>
        <p className="font-display text-2xl font-semibold text-[var(--color-text)] mb-3">
          {etapas.filter((e) => e.completada).length} de {etapas.length}
        </p>

        <div className="h-2 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden mb-5">
          <div
            className="h-full rounded-full bg-[var(--color-primary)] transition-all"
            style={{ width: `${porcentaje}%` }}
          />
        </div>

        <ul className="flex flex-col gap-1 mb-3">
          {etapasVisibles.map((etapa) => {
            const esActual = etapa.id === etapaActual;
            return (
              <li key={etapa.id}>
                <div
                  className={`flex items-center gap-2.5 px-2 py-2 rounded-lg text-sm ${
                    esActual
                      ? 'bg-[var(--color-bg-secondary)] text-[var(--color-primary)] font-medium'
                      : 'text-[var(--color-text-secondary)]'
                  }`}
                >
                  {etapa.completada ? (
                    <CheckCircle2 size={16} className="text-[var(--color-success)] shrink-0" aria-hidden="true" />
                  ) : (
                    <Circle size={16} className="shrink-0" aria-hidden="true" />
                  )}
                  <span className="truncate">{etapa.nombre}</span>
                </div>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="flex items-center gap-1 text-sm font-medium text-[var(--color-primary)] hover:underline px-2"
        >
          Ver todas las etapas <ChevronRight size={14} aria-hidden="true" />
        </button>
      </aside>

      {/* Contenido principal */}
      <div className="flex flex-col gap-6 min-w-0">
        <div>
          <h1 className="font-display text-2xl font-semibold text-[var(--color-text)]">
            Portal Estudiante — IGP
          </h1>
          <p className="text-[var(--color-text-secondary)] text-sm">
            Bienvenido al Sistema de Investigación y Tesis{user?.nombre ? `, ${user.nombre}` : ''}.
          </p>
        </div>

        {!proyectoIniciado && (
          <div className="bg-[var(--color-primary)] text-[var(--color-primary-text)] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <div>
              <p className="font-display text-lg font-semibold mb-1">¡Comienza tu proyecto de tesis!</p>
              <p className="text-sm opacity-90 max-w-lg">
                Está listo para iniciar tu proyecto. Se generará automáticamente un código único
                para comenzar con la carga de información.
              </p>
            </div>
            <button
              type="button"
              onClick={() => completarEtapa(etapas[0].id)}
              className="flex items-center gap-2 bg-[var(--color-bg)] text-[var(--color-primary)] px-4 py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <Rocket size={16} aria-hidden="true" /> Empezar Proyecto
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Código de Proyecto', value: PROYECTO_MOCK.codigo },
            { label: 'Días en proceso', value: PROYECTO_MOCK.diasEnProceso },
            { label: 'Estado', value: PROYECTO_MOCK.estado },
            { label: 'Carrera', value: PROYECTO_MOCK.carrera },
          ].map((stat) => (
            <div key={stat.label} className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-4">
              <p className="text-xs font-semibold tracking-wide text-[var(--color-text-secondary)] mb-1">
                {stat.label.toUpperCase()}
              </p>
              <p className="text-sm font-semibold text-[var(--color-text)] truncate">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div>
          <div
            role="tablist"
            aria-label="Secciones del portal"
            className="flex gap-1 border-b border-[var(--color-border)] overflow-x-auto"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap px-3 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'text-[var(--color-primary)] border-[var(--color-primary)]'
                    : 'text-[var(--color-text-secondary)] border-transparent hover:text-[var(--color-text)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="pt-5">
            {activeTab === 'general' ? (
              <div className="grid sm:grid-cols-3 gap-4">
                <QuickAccessCard
                  icon={FileText}
                  title="Mi proyecto actual"
                  description="Ver detalles de tu proyecto de tesis, estado actual y próximos pasos."
                />
                <QuickAccessCard
                  icon={Users2}
                  title="Mis jurados"
                  description="Información de contacto y perfil de tus jurados asignados."
                />
                <QuickAccessCard
                  icon={FolderOpen}
                  title="Formatos y plantillas"
                  description="Descarga formatos oficiales para cada etapa del proceso."
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center gap-2 py-16 border border-dashed border-[var(--color-border)] rounded-xl">
                {activeTab === 'calendario' && (
                  <Calendar size={22} className="text-[var(--color-text-secondary)]" aria-hidden="true" />
                )}
                {activeTab === 'faq' && (
                  <HelpCircle size={22} className="text-[var(--color-text-secondary)]" aria-hidden="true" />
                )}
                {activeTab === 'documentos' && (
                  <FolderOpen size={22} className="text-[var(--color-text-secondary)]" aria-hidden="true" />
                )}
                {activeTab === 'notificaciones' && (
                  <Bell size={22} className="text-[var(--color-text-secondary)]" aria-hidden="true" />
                )}
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {TABS.find((t) => t.id === activeTab)?.label} — próximamente.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickAccessCard({ icon: Icon, title, description }) {
  return (
    <Link
      to="#"
      className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl p-5 flex flex-col gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <div className="h-9 w-9 rounded-full bg-[var(--color-bg-secondary)] flex items-center justify-center">
        <Icon size={18} className="text-[var(--color-primary)]" aria-hidden="true" />
      </div>
      <div>
        <p className="font-medium text-[var(--color-text)] mb-1">{title}</p>
        <p className="text-sm text-[var(--color-text-secondary)]">{description}</p>
      </div>
    </Link>
  );
}
DASHBOARD_EOF

echo "Listo. Archivos creados/actualizados:"
echo "  src/components/layout/Sidebar.jsx"
echo "  src/components/layout/Topbar.jsx"
echo "  src/components/layout/MainLayout.jsx"
echo "  src/pages/tesista/Dashboard.jsx"
