import { createContext, useContext, useState } from 'react';

// TODO: validar estos 17 nombres/descripciones contra el reglamento oficial
// de grados y títulos de la UNA Puno (esto es trabajo de Investigación, no de código).
export const ETAPAS_BASE = [
  { nombre: 'Carga del proyecto', descripcion: 'El tesista carga la información inicial del proyecto de tesis.' },
  { nombre: 'Revisión de formato', descripcion: 'La Sub Unidad revisa que el documento cumpla el formato oficial.' },
  { nombre: 'Revisión del asesor', descripcion: 'El asesor asignado revisa el contenido del proyecto.' },
  { nombre: 'Aprobación del proyecto', descripcion: 'El proyecto es aprobado formalmente para continuar.' },
  { nombre: 'Designación de jurados', descripcion: 'Se asignan los jurados evaluadores del proyecto.' },
  { nombre: 'Desarrollo de tesis', descripcion: 'El tesista desarrolla la investigación completa.' },
  { nombre: 'Revisión de avance 1', descripcion: 'Primera revisión de avance por parte del asesor.' },
  { nombre: 'Revisión de avance 2', descripcion: 'Segunda revisión de avance por parte del asesor.' },
  { nombre: 'Entrega de borrador final', descripcion: 'El tesista entrega el borrador final de la tesis.' },
  { nombre: 'Revisión de jurados', descripcion: 'Los jurados revisan el borrador entregado.' },
  { nombre: 'Levantamiento de observaciones', descripcion: 'El tesista corrige las observaciones de los jurados.' },
  { nombre: 'Aprobación de jurados', descripcion: 'Los jurados aprueban la versión final de la tesis.' },
  { nombre: 'Programación de sustentación', descripcion: 'Se programa la fecha de sustentación.' },
  { nombre: 'Sustentación', descripcion: 'El tesista sustenta su tesis ante el jurado.' },
  { nombre: 'Observaciones de sustentación', descripcion: 'Se levantan observaciones finales, si las hubiera.' },
  { nombre: 'Entrega de ejemplares finales', descripcion: 'El tesista entrega los ejemplares finales de la tesis.' },
  { nombre: 'Resolución de titulación', descripcion: 'Se emite la resolución que otorga el título profesional.' },
];

const ETAPAS_INICIALES = ETAPAS_BASE.map((etapa, i) => ({ id: i + 1, ...etapa, completada: false }));

const PROYECTO_INICIAL = {
  iniciado: false,
  codigo: null,
  titulo: '',
  fechaInicio: null,
  estado: 'No iniciado',
  carrera: 'Ingeniería de Sistemas',
};

const ThesisContext = createContext(null);

export function ThesisProvider({ children }) {
  const [etapas, setEtapas] = useState(ETAPAS_INICIALES);
  const [etapaActual, setEtapaActual] = useState(1);
  const [proyecto, setProyecto] = useState(PROYECTO_INICIAL);

  const porcentaje = Math.round((etapas.filter((e) => e.completada).length / etapas.length) * 100);

  const diasEnProceso = proyecto.fechaInicio
    ? Math.max(0, Math.floor((Date.now() - new Date(proyecto.fechaInicio).getTime()) / 86400000))
    : null;

  const etapaActualInfo = etapas.find((e) => e.id === etapaActual);

  const completarEtapa = (id) => {
    setEtapas((prev) => prev.map((e) => (e.id === id ? { ...e, completada: true } : e)));
    setEtapaActual((prev) => Math.min(prev + 1, etapas.length));
  };

  const iniciarProyecto = (titulo) => {
    const year = new Date().getFullYear();
    const random = Math.floor(1000 + Math.random() * 9000);
    setProyecto({
      iniciado: true,
      codigo: `IGP-${year}-${random}`,
      titulo: titulo?.trim() || 'Sin título asignado',
      fechaInicio: new Date().toISOString(),
      estado: 'En proceso',
      carrera: 'Ingeniería de Sistemas',
    });
    completarEtapa(1);
  };

  return (
    <ThesisContext.Provider
      value={{ etapas, etapaActual, etapaActualInfo, porcentaje, proyecto, diasEnProceso, iniciarProyecto, completarEtapa }}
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
