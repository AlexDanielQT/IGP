import { useState } from 'react';
import { FileText, Users, FileDown, Calendar, Bell, ChevronDown, CheckCircle2, Circle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useThesis } from '../../context/ThesisContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';

const TABS = [
  { id: 'general', label: 'Vista general' },
  { id: 'calendario', label: 'Calendario de sustentaciones' },
  { id: 'faq', label: 'Preguntas frecuentes' },
  { id: 'documentos', label: 'Documentos' },
  { id: 'notificaciones', label: 'Notificaciones' },
];

const FORMATOS = [
  { id: 'formato1', nombre: 'Formato 1 — Solicitud de proyecto de tesis' },
  { id: 'formato2', nombre: 'Formato 2 — Constancia de asesor' },
  { id: 'anexo01', nombre: 'Anexo 01 — Declaración de originalidad' },
  { id: 'anexo02', nombre: 'Anexo 02 — Autorización de sustentación' },
];

const FAQ_ITEMS = [
  { pregunta: '¿Cuánto dura el proceso de tesis?', respuesta: 'El proceso consta de 17 etapas normativas, desde la carga del proyecto hasta la resolución de titulación. La duración depende de los tiempos de revisión de tu asesor y jurados.' },
  { pregunta: '¿Cuándo se me asignan los jurados?', respuesta: 'Los jurados se designan en la etapa 5 (Designación de jurados), después de que tu proyecto sea aprobado.' },
  { pregunta: '¿Dónde descargo los formatos oficiales?', respuesta: 'En la pestaña "Documentos" de este panel encontrarás todos los formatos y anexos vigentes.' },
  { pregunta: '¿Qué pasa si el jurado encuentra observaciones?', respuesta: 'Existe una etapa dedicada a levantar observaciones antes de la aprobación final y otra antes de la sustentación.' },
];

function StatCard({ label, value }) {
  return (
    <div className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-3">
      <p className="text-xs text-[var(--color-text-secondary)] mb-1">{label}</p>
      <p className="text-sm font-semibold text-[var(--color-text)] truncate">{value}</p>
    </div>
  );
}

function QuickCard({ icon: Icon, title, description, onClick }) {
  return (
    <button
      type="button" onClick={onClick}
      className="text-left bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-4 hover:border-[var(--color-primary)] hover:shadow-sm transition-all
        focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-secondary)]"
    >
      <Icon size={20} className="text-[var(--color-primary)] mb-3" aria-hidden="true" />
      <p className="font-medium text-[var(--color-text)] mb-1">{title}</p>
      <p className="text-sm text-[var(--color-text-secondary)]">{description}</p>
    </button>
  );
}

function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="flex flex-col items-center text-center py-12 px-4 border border-dashed border-[var(--color-border)] rounded-lg">
      <Icon size={28} className="text-[var(--color-text-secondary)] mb-3" aria-hidden="true" />
      <p className="font-medium text-[var(--color-text)] mb-1">{title}</p>
      <p className="text-sm text-[var(--color-text-secondary)] max-w-sm">{description}</p>
    </div>
  );
}

function NotificationItem({ texto }) {
  return (
    <div className="flex items-start gap-3 border border-[var(--color-border)] rounded-lg px-4 py-3">
      <Bell size={16} className="text-[var(--color-primary)] mt-0.5 shrink-0" aria-hidden="true" />
      <p className="text-sm text-[var(--color-text)]">{texto}</p>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const { etapas, etapaActual, etapaActualInfo, porcentaje, proyecto, diasEnProceso, iniciarProyecto } = useThesis();

  const [activeTab, setActiveTab] = useState('general');
  const [modal, setModal] = useState(null); // 'iniciar' | 'proyecto' | 'jurados' | 'formatos' | null
  const [tituloDraft, setTituloDraft] = useState('');
  const [faqAbierta, setFaqAbierta] = useState(null);

  const jurados = proyecto.iniciado && etapaActual >= 5
    ? [
        { nombre: 'Dr. Carlos Mamani Quispe', rol: 'Presidente' },
        { nombre: 'Mg. Rosa Huanca Ticona', rol: 'Primer miembro' },
        { nombre: 'Mg. Efraín Condori Apaza', rol: 'Segundo miembro' },
      ]
    : [];

  const handleConfirmarInicio = (e) => {
    e.preventDefault();
    iniciarProyecto(tituloDraft);
    setTituloDraft('');
    setModal(null);
  };

  const handleDescargar = (nombreArchivo) => {
    const blob = new Blob(
      [`Documento de ejemplo: ${nombreArchivo}\n\nArchivo de demostración generado por el prototipo IGP.`],
      { type: 'text/plain' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${nombreArchivo}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="font-medium text-[var(--color-text)]">
            Etapa {etapaActual} de {etapas.length} · {etapaActualInfo?.nombre}
          </span>
          <span className="font-semibold text-[var(--color-primary)]">{porcentaje}%</span>
        </div>
        <div className="h-2 rounded-full bg-[var(--color-bg)] border border-[var(--color-border)] overflow-hidden">
          <div className="h-full bg-[var(--color-primary)] transition-all" style={{ width: `${porcentaje}%` }} />
        </div>
      </div>

      <h1 className="font-display text-2xl font-semibold text-[var(--color-text)] mb-1">Portal Estudiante — IGP</h1>
      <p className="text-[var(--color-text-secondary)] mb-6">
        Bienvenido{user?.nombre ? `, ${user.nombre}` : ''} al Sistema de Investigación y Tesis.
      </p>

      {!proyecto.iniciado ? (
        <Card className="mb-6 bg-[var(--color-bg-secondary)] border-l-4 border-l-[var(--color-primary)]">
          <p className="font-semibold text-[var(--color-text)] mb-1">¡Comienza tu proyecto de tesis!</p>
          <p className="text-sm text-[var(--color-text-secondary)] mb-4 max-w-2xl">
            Se generará automáticamente un código único para tu proyecto y podrás comenzar con la carga de
            información. Si piensas hacer la investigación en grupo, asegúrate de que tu compañero esté
            registrado en el sistema y que no tengas un proyecto activo en tu carrera.
          </p>
          <Button onClick={() => setModal('iniciar')}>Empezar Proyecto</Button>
        </Card>
      ) : (
        <Card className="mb-6">
          <p className="font-semibold text-[var(--color-text)] mb-1">{proyecto.titulo}</p>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Tu proyecto está en curso. Etapa actual: <strong>{etapaActualInfo?.nombre}</strong>.
          </p>
        </Card>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <StatCard label="Código de Proyecto" value={proyecto.codigo ?? 'No asignado'} />
        <StatCard label="Días en proceso" value={diasEnProceso !== null ? `${diasEnProceso} día${diasEnProceso === 1 ? '' : 's'}` : '-'} />
        <StatCard label="Estado" value={proyecto.estado} />
        <StatCard label="Carrera" value={proyecto.carrera} />
      </div>

      <div role="tablist" aria-label="Secciones del portal" className="flex gap-1 border-b border-[var(--color-border)] mb-6 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.id} role="tab" aria-selected={activeTab === tab.id} onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors
              focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] rounded-t
              ${activeTab === tab.id ? 'border-[var(--color-primary)] text-[var(--color-primary)]' : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'general' && (
        <div className="grid sm:grid-cols-3 gap-4">
          <QuickCard icon={FileText} title="Mi proyecto actual" description="Ver detalles de tu proyecto, estado actual y próximos pasos." onClick={() => setModal('proyecto')} />
          <QuickCard icon={Users} title="Mis jurados" description="Información de contacto y perfil de tus jurados asignados." onClick={() => setModal('jurados')} />
          <QuickCard icon={FileDown} title="Formatos y plantillas" description="Descarga formatos oficiales para cada etapa del proceso." onClick={() => setModal('formatos')} />
        </div>
      )}

      {activeTab === 'calendario' && (
        <EmptyState
          icon={Calendar} title="Sin sustentaciones programadas"
          description={etapaActual >= 13 ? 'Tu sustentación se está coordinando con tus jurados.' : 'Esta sección se activa al llegar a la etapa 13: Programación de sustentación.'}
        />
      )}

      {activeTab === 'faq' && (
        <div className="flex flex-col gap-2">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = faqAbierta === i;
            return (
              <div key={item.pregunta} className="border border-[var(--color-border)] rounded-lg">
                <button
                  type="button" onClick={() => setFaqAbierta(isOpen ? null : i)} aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-[var(--color-text)]
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] rounded-lg"
                >
                  {item.pregunta}
                  <ChevronDown size={16} className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {isOpen && <p className="px-4 pb-3 text-sm text-[var(--color-text-secondary)]">{item.respuesta}</p>}
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'documentos' && (
        <div className="flex flex-col gap-2">
          {FORMATOS.map((f) => (
            <div key={f.id} className="flex items-center justify-between gap-3 border border-[var(--color-border)] rounded-lg px-4 py-3">
              <span className="text-sm text-[var(--color-text)]">{f.nombre}</span>
              <Button variant="secondary" onClick={() => handleDescargar(f.nombre)}>Descargar</Button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'notificaciones' && (
        proyecto.iniciado ? (
          <div className="flex flex-col gap-2">
            <NotificationItem texto={`Tu proyecto "${proyecto.titulo}" fue registrado correctamente.`} />
            <NotificationItem texto={`Etapa actual: ${etapaActualInfo?.nombre}.`} />
          </div>
        ) : (
          <EmptyState icon={Bell} title="Sin notificaciones" description="Empieza tu proyecto para recibir actualizaciones de cada etapa." />
        )
      )}

      <Modal open={modal === 'iniciar'} onClose={() => setModal(null)} title="Empezar proyecto de tesis">
        <form onSubmit={handleConfirmarInicio}>
          <Input
            id="titulo-proyecto" label="Título tentativo de tu tesis (opcional)"
            value={tituloDraft} onChange={(e) => setTituloDraft(e.target.value)}
            placeholder="Ej. Sistema de gestión de proyectos de tesis..."
          />
          <p className="text-xs text-[var(--color-text-secondary)] mb-4">
            Podrás editar el título más adelante. Al confirmar, se genera tu código de proyecto.
          </p>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={() => setModal(null)}>Cancelar</Button>
            <Button type="submit">Confirmar</Button>
          </div>
        </form>
      </Modal>

      <Modal open={modal === 'proyecto'} onClose={() => setModal(null)} title="Mi proyecto actual">
        {proyecto.iniciado ? (
          <div>
            <p className="text-sm text-[var(--color-text-secondary)] mb-1">Título</p>
            <p className="font-medium text-[var(--color-text)] mb-4">{proyecto.titulo}</p>
            <p className="text-sm text-[var(--color-text-secondary)] mb-1">Código</p>
            <p className="font-medium text-[var(--color-text)] mb-4">{proyecto.codigo}</p>
            <p className="text-sm text-[var(--color-text-secondary)] mb-2">Progreso de etapas</p>
            <ul className="flex flex-col gap-1.5 max-h-64 overflow-y-auto">
              {etapas.map((etapa) => (
                <li key={etapa.id} className="flex items-center gap-2 text-sm">
                  {etapa.completada
                    ? <CheckCircle2 size={15} className="text-[var(--color-success)]" aria-hidden="true" />
                    : <Circle size={15} className={etapa.id === etapaActual ? 'text-[var(--color-primary)]' : 'text-[var(--color-border)]'} aria-hidden="true" />}
                  <span className={etapa.id === etapaActual ? 'font-semibold text-[var(--color-text)]' : 'text-[var(--color-text-secondary)]'}>
                    {etapa.id}. {etapa.nombre}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-sm text-[var(--color-text-secondary)]">Aún no has iniciado un proyecto de tesis.</p>
        )}
      </Modal>

      <Modal open={modal === 'jurados'} onClose={() => setModal(null)} title="Mis jurados">
        {jurados.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {jurados.map((j) => (
              <li key={j.nombre} className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-[var(--color-primary)] text-[var(--color-primary-text)] flex items-center justify-center text-xs font-semibold shrink-0">
                  {j.nombre.split(' ').slice(0, 2).map((p) => p[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--color-text)]">{j.nombre}</p>
                  <p className="text-xs text-[var(--color-text-secondary)]">{j.rol}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-[var(--color-text-secondary)]">
            Aún no se han asignado jurados. Se asignan en la etapa 5: Designación de jurados.
          </p>
        )}
      </Modal>

      <Modal open={modal === 'formatos'} onClose={() => setModal(null)} title="Formatos y plantillas">
        <ul className="flex flex-col gap-2">
          {FORMATOS.map((f) => (
            <li key={f.id} className="flex items-center justify-between gap-3">
              <span className="text-sm text-[var(--color-text)]">{f.nombre}</span>
              <Button variant="secondary" onClick={() => handleDescargar(f.nombre)}>Descargar</Button>
            </li>
          ))}
        </ul>
      </Modal>
    </div>
  );
}
