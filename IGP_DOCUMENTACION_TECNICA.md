# IGP — Interfaz de Gestión de Proyectos

Documentación técnica del estado actual del proyecto. Curso SIS310 · Interacción Humano-Computador · UNA Puno · 2026-I.

> Este documento describe **lo que existe hoy en el código**, no el diseño final ni el alcance completo del sistema. Se actualiza a medida que avanza el proyecto.

---

## Índice

1. [Resumen del proyecto](#1-resumen-del-proyecto)
2. [Stack tecnológico](#2-stack-tecnológico)
3. [Estructura de carpetas](#3-estructura-de-carpetas)
4. [Sistema de diseño](#4-sistema-de-diseño)
5. [Arquitectura de la aplicación](#5-arquitectura-de-la-aplicación)
6. [Páginas públicas](#6-páginas-públicas)
7. [Autenticación](#7-autenticación)
8. [Layout autenticado](#8-layout-autenticado)
9. [Portal del tesista](#9-portal-del-tesista)
10. [Componentes UI reutilizables](#10-componentes-ui-reutilizables)
11. [Datos simulados (mocks)](#11-datos-simulados-mocks)
12. [Cobertura de heurísticas de Nielsen](#12-cobertura-de-heurísticas-de-nielsen)
13. [Pendiente / próximos pasos](#13-pendiente--próximos-pasos)
14. [Housekeeping](#14-housekeeping)

---

## 1. Resumen del proyecto

**IGP** es un sistema web que digitaliza el proceso de tesis de pregrado de la Universidad Nacional del Altiplano (UNA Puno), conectando a **tesistas**, **asesores** y **jurados** en una sola plataforma. Está basado en dos reglamentos oficiales de la universidad:

- *Reglamento del Registro, Presentación y Dictamen de los Proyectos de Tesis de Pregrado* (R.R. N.º 0924-2025-R-UNA)
- *Reglamento de Presentación, Dictamen de Borradores y Defensa de la Tesis* (R.R. N.º 0932-2025-R-UNA)

El proceso completo consta de **17 etapas normativas**, divididas en dos bloques:

- **Proyecto de tesis** (8 etapas): desde la carga del proyecto hasta el acta de dictamen.
- **Borrador de tesis** (9 etapas): desde la habilitación del borrador hasta la presentación del ejemplar definitivo.

Por ahora el desarrollo se concentra **exclusivamente en el perfil tesista**. Los perfiles asesor y jurado tienen su ruteo y layout preparados, pero sin pantallas propias todavía.

---

## 2. Stack tecnológico

| Herramienta | Uso |
|---|---|
| **React 18 + Vite** | SPA, dev server con HMR |
| **React Router v6** (`createBrowserRouter`) | Ruteo con layouts anidados y rutas protegidas |
| **Tailwind CSS** | Utilidades de estilo, con variables CSS custom para theming |
| **lucide-react** | Íconos |
| **Context API** (sin librería externa de estado) | Auth, tema visual, progreso de tesis |
| **Google Fonts** (Newsreader + Inter) | Tipografía display + UI |

No hay backend conectado todavía — toda la persistencia vive en memoria (`useState`) y se pierde al recargar la página.

---

## 3. Estructura de carpetas

```
src/
├── App.jsx                    # Monta los providers globales + router
├── main.jsx                   # Entry point de Vite/React
├── index.css                  # Import de themes.css + directivas Tailwind
├── styles/
│   └── themes.css             # Los 6 temas visuales (variables CSS)
├── components/
│   ├── layout/
│   │   ├── MainLayout.jsx     # Shell autenticado: Sidebar + Topbar + botón Ayuda
│   │   ├── Sidebar.jsx        # Navegación lateral por rol, con drawer mobile
│   │   ├── Topbar.jsx         # Barra superior autenticada
│   │   ├── PublicNavbar.jsx   # Navbar de las páginas públicas
│   │   └── PublicFooter.jsx   # Footer de las páginas públicas
│   └── ui/
│       ├── Button.jsx
│       ├── Card.jsx
│       ├── Input.jsx
│       ├── Select.jsx
│       └── ThemeSwitcher.jsx  # Selector de tema (popover con muestras de color)
├── context/
│   ├── AuthContext.jsx        # Usuario logueado (mock, sin backend)
│   ├── ThemeContext.jsx       # Tema visual activo
│   └── ThesisContext.jsx      # Estado del proyecto de tesis del tesista
├── pages/
│   ├── public/Home.jsx        # Landing pública
│   ├── auth/Login.jsx
│   ├── auth/Register.jsx
│   ├── tesista/Dashboard.jsx  # Portal del tesista (única pantalla construida)
│   ├── asesor/                # Vacío — pendiente
│   └── jurado/                # Vacío — pendiente
└── routes/
    ├── routes.jsx             # Definición de rutas
    └── ProtectedRoute.jsx     # Guard por rol (no auditado en esta documentación)
```

---

## 4. Sistema de diseño

### 4.1 Temas visuales (`src/styles/themes.css`)

Todo el color de la app pasa por **variables CSS**, nunca por valores hardcodeados en los componentes. Hay **6 temas**, activados agregando una clase al `<html>`:

| Tema | Clase | Propósito |
|---|---|---|
| Claro | *(ninguna — es el `:root` por defecto)* | Tema institucional: navy `#16305c` + dorado `#a8860a` |
| Oscuro | `.theme-dark` | Preferencia de comodidad visual |
| Alto contraste | `.theme-high-contrast` | Cumplimiento WCAG AAA — blanco puro sobre negro puro |
| Protanopia | `.theme-protanopia` | Daltonismo rojo-verde (paleta Okabe-Ito) |
| Deuteranopia | `.theme-deuteranopia` | Daltonismo rojo-verde (paleta Okabe-Ito) |
| Tritanopia | `.theme-tritanopia` | Daltonismo azul-amarillo |

Variables disponibles en cada tema: `--color-bg`, `--color-bg-secondary`, `--color-text`, `--color-text-secondary`, `--color-border`, `--color-primary`, `--color-primary-text`, `--color-accent`, `--color-error`, `--color-error-bg`, `--color-success`, `--color-success-bg`, `--color-focus`.

**Regla de oro para cualquier componente nuevo:** usar siempre `bg-[var(--color-x)]`, nunca clases de color fijas de Tailwind (`bg-blue-600`, etc.) — de lo contrario el componente no reacciona a los 6 temas.

### 4.2 Cómo cambia el tema (`ThemeContext.jsx`)

```jsx
useEffect(() => {
  const root = document.documentElement;
  THEMES.forEach(({ value }) => root.classList.remove(`theme-${value}`));
  if (theme !== 'light') root.classList.add(`theme-${theme}`);
  localStorage.setItem('igp-theme', theme);
}, [theme]);
```

El tema persiste en `localStorage`. El selector visual está en `ThemeSwitcher.jsx`: un popover (no un `<select>` nativo) que muestra 3 pastillas de color por tema como vista previa real, más un check en el tema activo.

### 4.3 Tipografía (`tailwind.config.js`)

- **`font-display`** → Newsreader (serif editorial) — títulos, hero, nombre de marca.
- **`font-sans`** → Inter — UI, formularios, texto de cuerpo. Es la fuente base del `<body>`.

Cargadas vía Google Fonts en `index.html`, con `preconnect` para performance.

### 4.4 Accesibilidad aplicada

- Objetivos táctiles de mínimo 44×44px en todos los elementos interactivos (`min-h-[44px]`).
- `focus-visible` con anillo de foco (`--color-focus`) en todos los controles.
- `aria-label`, `aria-expanded`, `aria-current`, `aria-hidden` aplicados donde corresponde (menú mobile, popover de tema, tabs, botón de ayuda).
- El botón flotante de Ayuda y el `ThemeSwitcher` están siempre visibles, incluso en mobile — no se esconden detrás de menús secundarios.

---

## 5. Arquitectura de la aplicación

### 5.1 Providers globales (`App.jsx`)

```jsx
<ThemeProvider>
  <AuthProvider>
    <ThesisProvider>
      <RouterProvider router={router} />
    </ThesisProvider>
  </AuthProvider>
</ThemeProvider>
```

### 5.2 Rutas (`routes/routes.jsx`)

```
/                    → Home (pública)
/login               → Login (pública)
/register            → Register (pública)

[ProtectedRoute rolesPermitidos=['tesista']]
  └── MainLayout
        └── /tesista/dashboard   → Dashboard

[ProtectedRoute rolesPermitidos=['asesor']]
  └── MainLayout  (sin rutas hijas todavía)

[ProtectedRoute rolesPermitidos=['jurado']]
  └── MainLayout  (sin rutas hijas todavía)
```

Nota técnica: como ni `ProtectedRoute` ni `MainLayout` declaran un `path` propio (son rutas de layout puro), React Router no acumula ningún prefijo de ruta — por eso la ruta del dashboard se declara completa como `'tesista/dashboard'` y no solo `'dashboard'`.

`ProtectedRoute.jsx` no ha sido compartido/auditado en esta documentación — se asume, por el patrón de uso (`rolesPermitidos={['tesista']}`), que valida el rol del usuario autenticado contra la lista permitida y redirige si no coincide.

---

## 6. Páginas públicas

### 6.1 Home (`pages/public/Home.jsx`)

Landing institucional: hero con escudo UNA Puno, título en `font-display`, dos CTAs (Regístrate / Iniciar Sesión), y una sección de 4 stats (Proyectos, Investigadores, Publicaciones, Acreditaciones) con datos de ejemplo.

### 6.2 Login / Register (`pages/auth/`)

Formularios funcionales pero **sin backend real**:

- `Login.jsx` tiene un selector de rol "temporal para pruebas" (tesista/asesor/jurado) que se elimina cuando haya login real. Llama a `AuthContext.login()` con lo que se haya tipeado, sin validar contraseña contra ningún servidor.
- `Register.jsx` valida formato de DNI (8 dígitos), correo, longitud de contraseña y coincidencia de contraseñas — todo client-side, sin crear ninguna cuenta real.

### 6.3 `PublicNavbar.jsx`

Navbar responsive con menú hamburguesa propio en pantallas `< 1024px` (breakpoint `lg`), subrayado dorado en el link activo, y el `ThemeSwitcher` siempre visible tanto en desktop como en el panel mobile.

---

## 7. Autenticación

`AuthContext.jsx` es un mock total:

```jsx
const [user, setUser] = useState(null); // { nombre, correo, rol }
const login = (userData) => setUser(userData);
const logout = () => setUser(null);
```

No hay tokens, no hay verificación de contraseña, no hay persistencia entre recargas de página (a diferencia del tema visual, que sí persiste vía `localStorage`). Cualquier combinación de correo/contraseña "loguea" al usuario.

---

## 8. Layout autenticado

### 8.1 `MainLayout.jsx`

Shell que envuelve todas las pantallas protegidas: `Sidebar` + `Topbar` + `<Outlet />` para el contenido de la página, más un **botón flotante de Ayuda** (esquina inferior derecha, persistente en toda la app autenticada — evidencia directa de la heurística H10).

### 8.2 `Sidebar.jsx`

- Menú por rol (`MENUS = { tesista, asesor, jurado }`) — actualmente solo `tesista` tiene un ítem real ("Dashboard").
- En desktop (`≥ lg`) es fijo. En mobile es un **drawer** que se abre/cierra con overlay, controlado desde `Topbar`.
- Botón "Cerrar sesión" al fondo, que llama a `logout()` y navega a `/`.

### 8.3 `Topbar.jsx`

- Botón hamburguesa (solo visible en mobile) para abrir el drawer del Sidebar.
- `ThemeSwitcher`.
- Ícono de notificaciones (decorativo, sin funcionalidad todavía).
- Avatar con iniciales del usuario + nombre + rol.

---

## 9. Portal del tesista

Única pantalla construida hasta ahora: `pages/tesista/Dashboard.jsx`. Tiene **dos estados** según `ThesisContext`:

### 9.1 Estado "sin proyecto" (`proyectoIniciado === false`)

Pantalla minimalista: saludo + tarjeta "Carrera Activa" + una tarjeta central con botón **"Iniciar Proyecto"**, más dos chips informativos ("8 etapas · Proyecto de tesis" / "9 etapas · Borrador de tesis"). No se muestra panel de progreso ni stats — todavía no hay nada que mostrar.

### 9.2 Estado "en progreso" (`proyectoIniciado === true`)

Al hacer clic en "Iniciar Proyecto" se genera un código de proyecto mock (`P26-XXXXXX`) y aparece el dashboard completo:

- **Banner de estado**: `Etapa X/17 · [descripción de la etapa actual]` + `% completado · días en etapa`.
- **Panel de progreso** (columna izquierda, sticky en desktop): las 17 etapas agrupadas en "Proyecto de tesis" (8) y "Borrador de tesis" (9), con ícono de completada/actual/pendiente por etapa.
- **Tarjeta "Elige el tipo de tu proyecto"**: aparece mientras la etapa 1 no esté completada — recuerda que el proyecto puede ser individual o grupal (máx. 2 integrantes, según Disposición Séptima del primer reglamento).
- **Stats**: Código de Proyecto, Días en proceso, Estado, Carrera.
- **Tabs**: Vista general (con 6 tarjetas de acceso rápido), Calendario de sustentaciones, Preguntas frecuentes, Documentos, Notificaciones — las últimas 4 son placeholders "próximamente".

### 9.3 `ThesisContext.jsx` — las 17 etapas

```js
{ id, nombre, grupo, descripcion, completada }
```

⚠️ **Importante:** los `nombre` y `descripcion` de las 17 etapas son una **interpretación propia** de los artículos de ambos reglamentos, cruzada con una captura de referencia del sistema PGI real (`pgi.vriunap.pe`). No son una transcripción literal artículo-por-nombre. Antes de usarlos como contenido final de la entrega, **verificarlos contra el formato específico de la Escuela Profesional de Ingeniería de Sistemas**. En particular, las etapas 16 y 17 ("Defensa de tesis", "Presentación final") fueron inferidas del Título VII-IX del segundo reglamento porque no se alcanzaron a ver en la captura de referencia.

API expuesta por el contexto:

| Campo/función | Descripción |
|---|---|
| `etapas` | Array de las 17 etapas |
| `etapaActual` | id de la etapa en curso (arranca en `1`) |
| `porcentaje` | % de etapas completadas |
| `diasEnEtapaActual` | mock, siempre `0` — pendiente de fechas reales |
| `proyectoIniciado` | boolean — si el tesista ya presionó "Iniciar Proyecto" |
| `codigoProyecto` | código mock generado al iniciar, o `null` |
| `iniciarProyecto()` | pasa `proyectoIniciado` a `true` y genera el código |
| `completarEtapa(id)` | marca una etapa como completada y avanza `etapaActual` |

---

## 10. Componentes UI reutilizables (`components/ui/`)

| Componente | Notas |
|---|---|
| `Button.jsx` | Variantes `primary` / `secondary` / `cancel`. `min-h-[44px]` en todas. |
| `Card.jsx` | Contenedor simple con `title` opcional. |
| `Input.jsx` | Soporta ícono izquierdo, estado de error con `aria-invalid` + `aria-describedby`. |
| `Select.jsx` | Mismo patrón visual que `Input`. |
| `ThemeSwitcher.jsx` | Popover con muestras de color por tema — ver [4.2](#42-cómo-cambia-el-tema-themecontextjsx). |

**Inconsistencia conocida y no resuelta:** `Button.jsx`, `Input.jsx` y `Select.jsx` usan `rounded-md`, mientras que el navbar/hero/dashboard ya usan `rounded-lg`/`rounded-xl`. Falta unificar quando se rediseñen Login/Register.

---

## 11. Datos simulados (mocks)

Todo lo que ves con datos "reales" en el dashboard es simulado. Lista completa para no perder de vista qué falta conectar a un backend real:

| Dato | Ubicación | Estado |
|---|---|---|
| Usuario logueado | `AuthContext` | Cualquier correo/contraseña "funciona" |
| Nombre/rol del usuario | `Login.jsx` → se deriva del correo tipeado | No viene de ningún registro real |
| Carrera / Facultad / Código de matrícula | `Dashboard.jsx` → `PROYECTO_MOCK` | Hardcodeado a "Ingeniería de Sistemas" |
| Código de proyecto | `ThesisContext` | Generado con `Math.random()` al iniciar |
| Días en proceso / días en etapa | `ThesisContext` | Siempre `0`, sin tracking de fechas reales |
| Las 17 etapas y su estado | `ThesisContext` | En memoria, se resetea al recargar la página |
| Notificaciones (ícono campana) | `Topbar.jsx` | Decorativo, sin datos ni funcionalidad |
| Tabs Calendario/FAQ/Documentos/Notificaciones | `Dashboard.jsx` | Placeholders "próximamente" |
| Stats de Home (Proyectos, Investigadores...) | `Home.jsx` | Valores de ejemplo fijos |

---

## 12. Cobertura de heurísticas de Nielsen

Referencia cruzada con el análisis ya sustentado (`10 Heurísticas de Nielsen — IGP`, Follano Mamani · Ñaupa Valeriano · Quispe Tapia, 2026-I):

| Heurística | Evidencia ya implementada en código |
|---|---|
| H1 · Visibilidad del estado | Banner "Etapa X/17", barra de progreso, panel de etapas |
| H2 · Concordancia con el mundo real | Nombres de etapa alineados a los reglamentos (con la salvedad de la sección 9.3) |
| H3 · Control y libertad | Navegación entre Login/Register, cierre de sesión siempre accesible |
| H4 · Consistencia y estándares | Variables CSS compartidas en todos los componentes, mismo patrón de tarjetas/botones |
| H5 · Prevención de errores | Validación de formulario en `Register.jsx` (DNI, correo, contraseñas) |
| H6 · Reconocimiento antes que recuerdo | Etapas siempre visibles, tabs siempre a la vista |
| H8 · Diseño estético y minimalista | Pantalla de pre-inicio deliberadamente vacía hasta que hay algo que mostrar |
| H10 · Ayuda y documentación | Botón flotante de Ayuda persistente en `MainLayout` |

**H7 (Flexibilidad) y H9 (Recuperación de errores)** siguen con plan de cobertura, no implementación — coincide con lo que ya declararon en el PDF de heurísticas.

---

## 13. Pendiente / próximos pasos

- [ ] Backend real (auth, persistencia de etapas, códigos de proyecto reales).
- [ ] Pantallas de asesor y jurado (carpetas creadas, sin contenido).
- [ ] Contenido real de las tabs Calendario / FAQ / Documentos / Notificaciones.
- [ ] Verificar y corregir los nombres/descripciones de las 17 etapas contra el formato oficial de la escuela.
- [ ] Unificar `border-radius` entre `Button`/`Input`/`Select` y el resto del sistema.
- [ ] Persistencia del estado de tesis (hoy se pierde al recargar).
- [ ] Auditar `ProtectedRoute.jsx` (no revisado en esta documentación).
- [ ] Reemplazar el selector de rol "temporal para pruebas" en `Login.jsx` una vez haya login real.

---

## 14. Housekeeping

Los archivos `setup_tesista_dashboard.sh`, `update_dashboard_normativa.sh` y `update_dashboard_pre_inicio.sh` que aparecen en la raíz del proyecto fueron scripts de un solo uso para generar/actualizar archivos rápidamente durante el desarrollo. Ya cumplieron su función — puedes borrarlos o moverlos a una carpeta `scripts/` fuera del control de versiones si quieres conservarlos como referencia, pero no son parte de la aplicación.
