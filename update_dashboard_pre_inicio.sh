#!/usr/bin/env bash
# Ejecutar desde la raíz del proyecto (igp-frontend) con:
#   bash update_dashboard_pre_inicio.sh
set -e

mkdir -p src/context
mkdir -p src/pages/tesista

# ---------------------------------------------------------------------------
# ThesisContext.jsx — agrega proyectoIniciado / codigoProyecto / iniciarProyecto
# ---------------------------------------------------------------------------
cat > src/context/ThesisContext.jsx << 'THESIS_EOF'
import { createContext, useContext, useState } from 'react';

// Los 17 pasos siguen el flujo normativo de la UNA-Puno:
// - "Proyecto de tesis" (etapas 1-8): Reglamento del Registro, Presentación
//   y Dictamen de los Proyectos de Tesis de Pregrado (R.R. 0924-2025-R-UNA).
// - "Borrador de tesis" (etapas 9-17): Reglamento de Presentación, Dictamen
//   de Borradores y Defensa de la Tesis (R.R. 0932-2025-R-UNA).
// Los nombres son una interpretación de los artículos de ambos reglamentos;
// verifícalos contra el formato específico de tu escuela profesional.
const ETAPAS_INICIALES = [
  { id: 1, nombre: 'Carga de proyecto', grupo: 'Proyecto de tesis', descripcion: 'El tesista carga el proyecto', completada: false },
  { id: 2, nombre: 'Revisión de formato', grupo: 'Proyecto de tesis', descripcion: 'Personal administrativo revisa el formato', completada: false },
  { id: 3, nombre: 'Revisión del Asesor', grupo: 'Proyecto de tesis', descripcion: 'El asesor revisa y autoriza el proyecto', completada: false },
  { id: 4, nombre: 'Revisión subdirector', grupo: 'Proyecto de tesis', descripcion: 'El subdirector de investigación valida el proyecto', completada: false },
  { id: 5, nombre: 'Sorteo de jurados', grupo: 'Proyecto de tesis', descripcion: 'Se sortean los jurados del proyecto', completada: false },
  { id: 6, nombre: 'Revisión de jurados', grupo: 'Proyecto de tesis', descripcion: 'Los jurados revisan el proyecto', completada: false },
  { id: 7, nombre: 'Proceso de dictaminación', grupo: 'Proyecto de tesis', descripcion: 'Los jurados emiten su dictamen', completada: false },
  { id: 8, nombre: 'Acta de dictamen', grupo: 'Proyecto de tesis', descripcion: 'Se registra el acta de dictamen', completada: false },
  { id: 9, nombre: 'Habilitación de borrador', grupo: 'Borrador de tesis', descripcion: 'El bachiller habilita el trámite de borrador', completada: false },
  { id: 10, nombre: 'Carga de borrador', grupo: 'Borrador de tesis', descripcion: 'El bachiller carga el borrador de tesis', completada: false },
  { id: 11, nombre: 'Revisión de formato', grupo: 'Borrador de tesis', descripcion: 'Personal administrativo revisa el formato del borrador', completada: false },
  { id: 12, nombre: 'Revisión por jurados', grupo: 'Borrador de tesis', descripcion: 'Los jurados revisan el borrador', completada: false },
  { id: 13, nombre: 'Dictamen de borrador', grupo: 'Borrador de tesis', descripcion: 'Se realiza la reunión de dictamen', completada: false },
  { id: 14, nombre: 'Preparación de sustentación', grupo: 'Borrador de tesis', descripcion: 'Se prepara la fecha de sustentación', completada: false },
  { id: 15, nombre: 'Sustentación programada', grupo: 'Borrador de tesis', descripcion: 'La sustentación ha sido programada', completada: false },
  { id: 16, nombre: 'Defensa de tesis', grupo: 'Borrador de tesis', descripcion: 'El bachiller defiende su tesis', completada: false },
  { id: 17, nombre: 'Presentación final', grupo: 'Borrador de tesis', descripcion: 'Se presenta el ejemplar definitivo', completada: false },
];

const ThesisContext = createContext(null);

export function ThesisProvider({ children }) {
  const [etapas, setEtapas] = useState(ETAPAS_INICIALES);
  const [etapaActual, setEtapaActual] = useState(1);
  const [diasEnEtapaActual, setDiasEnEtapaActual] = useState(0); // mock — vendrá del backend
  const [proyectoIniciado, setProyectoIniciado] = useState(false);
  const [codigoProyecto, setCodigoProyecto] = useState(null);
  const porcentaje = Math.round((etapas.filter((e) => e.completada).length / etapas.length) * 100);

  // Dispara el paso de "sin proyecto" a "Etapa 1/17 en curso".
  // No marca ninguna etapa como completada — solo habilita el flujo.
  const iniciarProyecto = () => {
    setProyectoIniciado(true);
    setCodigoProyecto(`P26-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const completarEtapa = (id) => {
    setEtapas((prev) => prev.map((e) => (e.id === id ? { ...e, completada: true } : e)));
    setEtapaActual((prev) => Math.min(prev + 1, etapas.length));
    setDiasEnEtapaActual(0);
  };

  return (
    <ThesisContext.Provider
      value={{
        etapas,
        etapaActual,
        porcentaje,
        diasEnEtapaActual,
        proyectoIniciado,
        codigoProyecto,
        iniciarProyecto,
        completarEtapa,
      }}
    >
      {children}
    </ThesisContext.Provider>
  );
}

export function useThesis() {
  const ctx = useContext(ThesisContext);
  if (!ctx) throw new Error('useThesis debe usarse dentro de ThesisProvider');
  return ctx;
}
THESIS_EOF

# ---------------------------------------------------------------------------
# pages/tesista/Dashboard.jsx — separa pantalla "pre-inicio" de dashboard rico
# ---------------------------------------------------------------------------
cat > src/pages/tesista/Dashboard.jsx << 'DASHBOARD_EOF'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, Users2, FolderOpen, Calendar, HelpCircle, Bell, ChevronRight,
  CheckCircle2, Circle, Rocket, Building2, ClipboardCheck, MessageCircleQuestion,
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

// Datos de matrícula — mock mientras no hay backend conectado.
const PROYECTO_MOCK = {
  diasEnProceso: 0,
  carrera: 'Ingeniería de Sistemas',
  facultad: 'Ing. Mecánica Eléctrica, Electrónica y Sistemas',
  codigoMatricula: '—',
};

const ACCENT_VARS = {
  primary: 'var(--color-primary)',
  accent: 'var(--color-accent)',
  success: 'var(--color-success)',
};

const QUICK_ACCESS = [
  { icon: FileText, title: 'Mi proyecto actual', description: 'Ver detalles de tu proyecto de tesis, estado actual y próximos pasos.', accent: 'primary' },
  { icon: Users2, title: 'Mis jurados', description: 'Información de contacto y perfil de tus jurados asignados.', accent: 'accent' },
  { icon: FolderOpen, title: 'Formatos y plantillas', description: 'Descarga formatos oficiales para cada etapa del proceso.', accent: 'success' },
  { icon: Calendar, title: 'Calendario de sustentaciones', description: 'Revisa las fechas programadas de revisión y defensa.', accent: 'primary' },
  { icon: ClipboardCheck, title: 'Dictámenes y comunicados', description: 'Consulta los dictámenes y comunicados oficiales de tu trámite.', accent: 'accent' },
  { icon: MessageCircleQuestion, title: 'Centro de ayuda', description: 'Resuelve dudas comunes sobre el proceso de tesis.', accent: 'success' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const {
    etapas, etapaActual, porcentaje, diasEnEtapaActual,
    proyectoIniciado, codigoProyecto, iniciarProyecto, completarEtapa,
  } = useThesis();
  const [activeTab, setActiveTab] = useState('general');

  if (!proyectoIniciado) {
    return <DashboardInicio user={user} onIniciar={iniciarProyecto} />;
  }

  const etapaActualData = etapas.find((e) => e.id === etapaActual);
  const mostrarEleccionTipo = etapaActual === 1 && !etapas.find((e) => e.id === 1)?.completada;

  const grupos = groupByStage(etapas);

  return (
    <div className="flex flex-col gap-4">
      {/* Banner de estado — franja persistente con la etapa actual */}
      {etapaActualData && (
        <div className="bg-[var(--color-primary)] text-[var(--color-primary-text)] rounded-lg px-4 py-2.5 flex items-center justify-between gap-3 text-sm">
          <span className="font-medium truncate">
            Etapa {etapaActual}/{etapas.length} · {etapaActualData.descripcion}
          </span>
          <span className="opacity-90 whitespace-nowrap shrink-0">
            {porcentaje}% · {diasEnEtapaActual} días
          </span>
        </div>
      )}

      <div className="grid lg:grid-cols-[300px_1fr] gap-6">
        {/* Panel de progreso */}
        <aside className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl p-5 h-fit lg:sticky lg:top-20 lg:self-start lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto">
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

          {grupos.map((grupo) => {
            const completadasGrupo = grupo.etapas.filter((e) => e.completada).length;
            return (
              <div key={grupo.nombre} className="mb-5 last:mb-0">
                <div className="flex items-center justify-between mb-2 px-1">
                  <p className="text-xs font-semibold text-[var(--color-text-secondary)]">{grupo.nombre}</p>
                  <span className="text-xs text-[var(--color-text-secondary)]">
                    {completadasGrupo} de {grupo.etapas.length}
                  </span>
                </div>
                <ul className="flex flex-col gap-1">
                  {grupo.etapas.map((etapa) => {
                    const esActual = etapa.id === etapaActual;
                    return (
                      <li key={etapa.id}>
                        <div
                          className={`flex items-start gap-2.5 px-2 py-2 rounded-lg text-sm ${
                            esActual
                              ? 'bg-[var(--color-bg-secondary)] text-[var(--color-primary)] font-medium'
                              : 'text-[var(--color-text-secondary)]'
                          }`}
                        >
                          {etapa.completada ? (
                            <CheckCircle2 size={16} className="text-[var(--color-success)] shrink-0 mt-0.5" aria-hidden="true" />
                          ) : esActual ? (
                            <span className="h-4 w-4 rounded-full border-2 border-[var(--color-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                          ) : (
                            <Circle size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
                          )}
                          <span className="min-w-0">
                            <span className="block truncate">{etapa.nombre}</span>
                            {esActual && (
                              <span className="block text-xs text-[var(--color-text-secondary)] font-normal">
                                {diasEnEtapaActual} días en etapa
                              </span>
                            )}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </aside>

        {/* Contenido principal */}
        <div className="flex flex-col gap-6 min-w-0">
          <DashboardHeader user={user} />

          {mostrarEleccionTipo && (
            <div className="bg-[var(--color-success-bg)] border border-[var(--color-success)] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <div className="flex items-start gap-3">
                <div
                  className="h-9 w-9 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'color-mix(in srgb, var(--color-success) 18%, transparent)' }}
                >
                  <Rocket size={18} className="text-[var(--color-success)]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-[var(--color-text)] mb-1">
                    Elige el tipo de tu proyecto
                  </p>
                  <p className="text-sm text-[var(--color-text-secondary)] max-w-lg">
                    Debes definir si realizarás tu proyecto de forma individual o grupal (máximo 2
                    integrantes), antes de comenzar con la carga de información.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => completarEtapa(1)}
                className="flex items-center gap-2 border-2 border-[var(--color-success)] text-[var(--color-success)] bg-[var(--color-bg)] px-4 py-2.5 rounded-lg font-medium hover:bg-[var(--color-success-bg)] transition-colors whitespace-nowrap"
              >
                Elección de Tipo <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: 'Código de Proyecto', value: codigoProyecto ?? '—', icon: Rocket, accent: 'primary' },
              { label: 'Días en proceso', value: PROYECTO_MOCK.diasEnProceso, icon: Calendar, accent: 'accent' },
              { label: 'Estado', value: 'Activo', icon: CheckCircle2, accent: 'success' },
              { label: 'Carrera', value: PROYECTO_MOCK.carrera, icon: Building2, accent: 'primary' },
            ].map((stat) => (
              <div key={stat.label} className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-4">
                <div
                  className="h-8 w-8 rounded-full flex items-center justify-center mb-2"
                  style={{ backgroundColor: `color-mix(in srgb, ${ACCENT_VARS[stat.accent]} 12%, transparent)` }}
                >
                  <stat.icon size={15} style={{ color: ACCENT_VARS[stat.accent] }} aria-hidden="true" />
                </div>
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
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {QUICK_ACCESS.map((card) => (
                    <QuickAccessCard key={card.title} {...card} />
                  ))}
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
    </div>
  );
}

// Pantalla mostrada antes de que el tesista inicie su proyecto — sin panel
// de progreso ni stats, ya que todavía no existen datos que mostrar.
function DashboardInicio({ user, onIniciar }) {
  return (
    <div className="flex flex-col gap-6">
      <DashboardHeader user={user} />

      <div className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl p-8 sm:p-10 flex flex-col items-center text-center gap-4 max-w-2xl mx-auto w-full">
        <div
          className="h-14 w-14 rounded-full flex items-center justify-center"
          style={{ backgroundColor: 'color-mix(in srgb, var(--color-primary) 12%, transparent)' }}
        >
          <Rocket size={26} className="text-[var(--color-primary)]" aria-hidden="true" />
        </div>
        <div>
          <p className="font-display text-xl font-semibold text-[var(--color-text)] mb-2">
            Aún no tienes un proyecto de tesis registrado
          </p>
          <p className="text-sm text-[var(--color-text-secondary)] max-w-md mx-auto">
            Al iniciar, se generará automáticamente un código de proyecto y comenzarás con la
            Etapa 1: Carga de proyecto, según el Reglamento del Registro, Presentación y Dictamen
            de los Proyectos de Tesis.
          </p>
        </div>
        <button
          type="button"
          onClick={onIniciar}
          className="flex items-center gap-2 bg-[var(--color-primary)] text-[var(--color-primary-text)] px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity mt-2"
        >
          <Rocket size={18} aria-hidden="true" /> Iniciar Proyecto
        </button>
      </div>

      <div className="flex flex-wrap justify-center gap-3 text-sm text-[var(--color-text-secondary)]">
        <span className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-full px-4 py-1.5">
          8 etapas · Proyecto de tesis
        </span>
        <span className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-full px-4 py-1.5">
          9 etapas · Borrador de tesis
        </span>
      </div>
    </div>
  );
}

// Encabezado compartido entre la pantalla de pre-inicio y el dashboard rico.
function DashboardHeader({ user }) {
  return (
    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-semibold text-[var(--color-text)]">
          Portal Estudiante — IGP
        </h1>
        <p className="text-[var(--color-text-secondary)] text-sm">
          Bienvenido al Sistema de Investigación y Tesis{user?.nombre ? `, ${user.nombre}` : ''}.
        </p>
      </div>

      <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg px-4 py-3 flex items-center gap-3 md:w-80 shrink-0">
        <div className="h-9 w-9 rounded-full bg-[var(--color-bg)] flex items-center justify-center shrink-0">
          <Building2 size={18} className="text-[var(--color-primary)]" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[var(--color-text-secondary)]">CARRERA ACTIVA</p>
          <p className="text-sm font-semibold text-[var(--color-text)] truncate">{PROYECTO_MOCK.carrera}</p>
          <p className="text-xs text-[var(--color-text-secondary)] truncate">
            {PROYECTO_MOCK.facultad} · {PROYECTO_MOCK.codigoMatricula}
          </p>
        </div>
      </div>
    </div>
  );
}

function QuickAccessCard({ icon: Icon, title, description, accent }) {
  return (
    <Link
      to="#"
      className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl p-5 flex flex-col gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <div
        className="h-9 w-9 rounded-full flex items-center justify-center"
        style={{ backgroundColor: `color-mix(in srgb, ${ACCENT_VARS[accent]} 12%, transparent)` }}
      >
        <Icon size={18} style={{ color: ACCENT_VARS[accent] }} aria-hidden="true" />
      </div>
      <div>
        <p className="font-medium text-[var(--color-text)] mb-1">{title}</p>
        <p className="text-sm text-[var(--color-text-secondary)]">{description}</p>
      </div>
    </Link>
  );
}

function groupByStage(etapas) {
  const orden = [];
  const map = new Map();
  etapas.forEach((etapa) => {
    if (!map.has(etapa.grupo)) {
      map.set(etapa.grupo, []);
      orden.push(etapa.grupo);
    }
    map.get(etapa.grupo).push(etapa);
  });
  return orden.map((nombre) => ({ nombre, etapas: map.get(nombre) }));
}
DASHBOARD_EOF

echo "Listo. Archivos actualizados:"
echo "  src/context/ThesisContext.jsx"
echo "  src/pages/tesista/Dashboard.jsx"
