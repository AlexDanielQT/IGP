import { Link } from 'react-router-dom';
import { FlaskConical, Users, FileText, Award, UserPlus, LogIn } from 'lucide-react';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';

const STATS = [
  { icon: FlaskConical, label: 'Proyectos', value: '+1,240', accent: 'blue' },
  { icon: Users, label: 'Investigadores', value: '850', accent: 'gold' },
  { icon: FileText, label: 'Publicaciones', value: '3,120', accent: 'blue' },
  { icon: Award, label: 'Acreditaciones', value: '12', accent: 'gold' },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <PublicNavbar />

      <main className="flex-1 bg-[var(--color-bg-secondary)]">
        <section className="max-w-3xl mx-auto text-center px-6 pt-20 pb-16 sm:pt-24 sm:pb-20">
          <img src="/images/logo-una.png" alt="Escudo UNA Puno" className="h-20 w-20 mx-auto mb-8" />

          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-[var(--color-accent)]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--color-accent)]">
              UNIVERSIDAD NACIONAL DEL ALTIPLANO
            </p>
            <span className="h-px w-8 bg-[var(--color-accent)]" aria-hidden="true" />
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[var(--color-primary)] leading-[1.1] tracking-tight mb-5">
            Interfaz de Gestión de Proyectos
          </h1>

          <p className="text-[var(--color-text-secondary)] text-base sm:text-lg mb-10 max-w-xl mx-auto">
            Centraliza y simplifica los procesos de investigación universitaria en
            un ecosistema digital robusto, accesible y eficiente.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/register"
              className="flex items-center gap-2 bg-[var(--color-primary)] text-[var(--color-primary-text)] px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity w-full sm:w-auto justify-center"
            >
              <UserPlus size={18} /> Regístrate
            </Link>
            <Link
              to="/login"
              className="flex items-center gap-2 border border-[var(--color-primary)] text-[var(--color-primary)] px-6 py-3 rounded-lg font-medium hover:bg-[var(--color-bg)] transition-colors w-full sm:w-auto justify-center"
            >
              <LogIn size={18} /> Iniciar Sesión
            </Link>
          </div>
        </section>

        <section className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 px-6 pb-20 sm:pb-24">
          {STATS.map(({ icon: Icon, label, value, accent }) => {
            const accentVar = accent === 'blue' ? 'var(--color-primary)' : 'var(--color-accent)';
            return (
              <div
                key={label}
                className="bg-[var(--color-bg)] rounded-xl p-5 border border-[var(--color-border)] shadow-sm
                  hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <div
                  className="h-10 w-10 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: `color-mix(in srgb, ${accentVar} 12%, transparent)` }}
                >
                  <Icon size={19} style={{ color: accentVar }} aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold tracking-wide text-[var(--color-text-secondary)] mb-1">
                  {label.toUpperCase()}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[var(--color-text)] tabular-nums">
                  {value}
                </p>
              </div>
            );
          })}
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
