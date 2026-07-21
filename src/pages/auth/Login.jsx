import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const REDIRECT_POR_ROL = {
  tesista: '/tesista/dashboard',
  asesor: '/asesor/dashboard',
  jurado: '/jurado/dashboard',
};

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ correo: '', password: '', recordarme: false, rol: 'tesista' });
  const [error, setError] = useState('');

  const handleChange = (campo) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [campo]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.correo || !form.password) {
      setError('Correo y contraseña son obligatorios.');
      return;
    }
    setError('');
    // TODO: reemplazar por la llamada real al backend
    login({ nombre: form.correo.split('@')[0], correo: form.correo, rol: form.rol });
    navigate(REDIRECT_POR_ROL[form.rol]);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <PublicNavbar />

      <main className="flex-1 bg-[var(--color-bg-secondary)]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center px-6 py-16">
          <div>
            <img src="/images/logo-una.png" alt="Escudo UNA Puno" className="h-20 w-20 mb-6" />
            <p className="text-xs font-semibold tracking-widest text-[var(--color-text-secondary)] mb-2">
              UNIVERSIDAD NACIONAL DEL ALTIPLANO
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--color-primary)] leading-tight mb-4">
              INTERFAZ DE GESTIÓN DE PROYECTOS
            </h1>
            <p className="text-[var(--color-text-secondary)] mb-6 max-w-md">
              Centraliza y simplifica los procesos de investigación universitaria en un solo lugar.
              Nuestra plataforma robusta está diseñada para la excelencia administrativa y académica.
            </p>
            <hr className="border-[var(--color-border)] mb-4 max-w-md" />
            <p className="text-xs tracking-wide text-[var(--color-text-secondary)]">
              SUB UNIDAD DE PLATAFORMA DE INVESTIGACIÓN Y DESARROLLO
            </p>
          </div>

          <div className="bg-[var(--color-bg)] rounded-xl border border-[var(--color-border)] shadow-sm p-8 max-w-md w-full mx-auto">
            <h2 className="text-xl font-bold text-[var(--color-text)] mb-1">Bienvenido</h2>
            <p className="text-sm text-[var(--color-text-secondary)] mb-6">Ingrese sus credenciales para acceder</p>

            <form onSubmit={handleSubmit} noValidate>
              <Input id="correo" label="Correo Electrónico" type="email" icon={Mail}
                value={form.correo} onChange={handleChange('correo')} placeholder="ejemplo@unap.edu.pe" />
              <Input id="password" label="Contraseña" type="password" icon={Lock}
                value={form.password} onChange={handleChange('password')} placeholder="********" />

              <div className="flex items-center justify-between mb-6 text-sm">
                <label className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                  <input type="checkbox" checked={form.recordarme} onChange={handleChange('recordarme')}
                    className="rounded border-[var(--color-border)]" />
                  Recordarme
                </label>
                <Link to="/recuperar-password" className="text-[var(--color-primary)] hover:underline">
                  ¿Olvidó su contraseña?
                </Link>
              </div>

              {/* Temporal mientras no hay backend */}
              <div className="mb-4">
                <label htmlFor="rol" className="text-xs text-[var(--color-text-secondary)] block mb-1">
                  Perfil (temporal para pruebas)
                </label>
                <select id="rol" value={form.rol} onChange={handleChange('rol')}
                  className="w-full min-h-[40px] px-3 py-1 rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] text-sm text-[var(--color-text)]">
                  <option value="tesista">Tesista</option>
                  <option value="asesor">Asesor</option>
                  <option value="jurado">Jurado</option>
                </select>
              </div>

              {error && <p className="text-sm text-[var(--color-error)] mb-4">{error}</p>}

              <Button type="submit" className="w-full flex items-center justify-center gap-2">
                Iniciar Sesión <ArrowRight size={16} />
              </Button>
            </form>

            <p className="text-sm text-center mt-6 text-[var(--color-text-secondary)]">
              ¿Aún no tiene cuenta?{' '}
              <Link to="/register" className="text-[var(--color-primary)] font-medium hover:underline">
                Registrarse ahora
              </Link>
            </p>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
