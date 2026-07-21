import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Info, User, FileText, CheckCircle2 } from 'lucide-react';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';
import heroImage from '../../assets/hero.png';

const SEXO_OPTIONS = [
  { value: 'femenino', label: 'Femenino' },
  { value: 'masculino', label: 'Masculino' },
  { value: 'prefiero_no_decir', label: 'Prefiero no decir' },
];

const initialForm = {
  dni: '', nombres: '', apellidos: '',
  correo: '', password: '', confirmarPassword: '',
  direccion: '', sexo: '', telefono: '',
};

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (campo) => (e) =>
    setForm((prev) => ({ ...prev, [campo]: e.target.value }));

  const validar = () => {
    const nuevosErrores = {};
    if (!/^\d{8}$/.test(form.dni)) nuevosErrores.dni = 'El DNI debe tener 8 dígitos.';
    if (!form.nombres) nuevosErrores.nombres = 'Campo obligatorio.';
    if (!form.apellidos) nuevosErrores.apellidos = 'Campo obligatorio.';
    if (!/\S+@\S+\.\S+/.test(form.correo)) nuevosErrores.correo = 'Correo inválido.';
    if (form.password.length < 8) nuevosErrores.password = 'Mínimo 8 caracteres.';
    if (form.confirmarPassword !== form.password) nuevosErrores.confirmarPassword = 'Las contraseñas no coinciden.';
    setErrors(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar()) return;
    // TODO: conectar al backend real
    navigate('/login');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <PublicNavbar />

      <main className="flex-1 bg-[var(--color-bg-secondary)]">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <h1 className="text-2xl md:text-3xl font-extrabold text-[var(--color-primary)] mb-1">
            Registre Una Cuenta Nueva
          </h1>
          <p className="text-[var(--color-text-secondary)] mb-8">
            Ingrese todos los datos necesarios para comenzar su gestión de proyectos.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <Info className="text-[var(--color-primary)]" size={20} />
                  <span className="text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-bg-secondary)] px-2 py-1 rounded">
                    REQUERIDO
                  </span>
                </div>
                <Input id="dni" label="DNI" value={form.dni} onChange={handleChange('dni')} error={errors.dni} placeholder="Escriba aquí" />
                <Input id="nombres" label="Nombres" value={form.nombres} onChange={handleChange('nombres')} error={errors.nombres} placeholder="Escriba aquí" />
                <Input id="apellidos" label="Apellidos" value={form.apellidos} onChange={handleChange('apellidos')} error={errors.apellidos} placeholder="Escriba aquí" />
              </Card>

              <Card>
                <div className="flex items-center justify-between mb-4">
                  <User className="text-[var(--color-primary)]" size={20} />
                  <span className="text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-bg-secondary)] px-2 py-1 rounded">
                    SEGURIDAD
                  </span>
                </div>
                <Input id="correo" label="Correo Electrónico" type="email" value={form.correo} onChange={handleChange('correo')} error={errors.correo} placeholder="Escriba aquí" />
                <Input id="password" label="Contraseña" type="password" value={form.password} onChange={handleChange('password')} error={errors.password} placeholder="Escriba aquí" />
                <Input id="confirmarPassword" label="Confirmar Contraseña" type="password" value={form.confirmarPassword} onChange={handleChange('confirmarPassword')} error={errors.confirmarPassword} placeholder="Escriba aquí" />
              </Card>

              <Card>
                <div className="flex items-center justify-between mb-4">
                  <FileText className="text-[var(--color-primary)]" size={20} />
                  <span className="text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-bg-secondary)] px-2 py-1 rounded">
                    ADICIONAL
                  </span>
                </div>
                <Input id="direccion" label="Dirección" value={form.direccion} onChange={handleChange('direccion')} placeholder="Escriba aquí" />
                <Select id="sexo" label="Sexo" value={form.sexo} onChange={handleChange('sexo')} options={SEXO_OPTIONS} />
                <Input id="telefono" label="Teléfono Celular" value={form.telefono} onChange={handleChange('telefono')} placeholder="Escriba aquí" />
              </Card>
            </div>

            <hr className="border-[var(--color-border)] mb-6" />

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-[var(--color-primary)] shrink-0 mt-1" size={22} />
                <div>
                  <p className="font-medium text-[var(--color-text)]">Verifique sus datos</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    Al hacer clic en registrar, acepta nuestros términos de servicio.
                  </p>
                </div>
              </div>
              <Button type="submit">Terminar Registro</Button>
            </div>
          </form>

          <img src={heroImage} alt="Campus UNA Puno" className="w-full rounded-lg" />
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
