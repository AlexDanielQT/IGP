# Estructura del Proyecto — IGP (Interfaz de Gestión de Proyectos)

**Curso:** SIS310 · Interacción Humano-Computador
**Institución:** Universidad Nacional del Altiplano (UNA Puno)
**Stack:** React + Vite + Tailwind CSS + React Router
**Estado:** Base arquitectónica completa · pantallas en construcción (3 de ~20)

Este documento describe la arquitectura actual del frontend (`igp-frontend/`), qué hace cada carpeta/archivo, y qué falta por construir. Sirve como mapa de referencia mientras se van trasladando las pantallas de Figma a código.

---

## 1. Resumen del sistema

El IGP digitaliza el proceso de tesis de pregrado de la UNA Puno. Conecta a **3 perfiles de usuario** (Tesista, Asesor, Jurado) a lo largo de **17 etapas normativas**, y debe cumplir los **principios POUR** de accesibilidad y las **10 heurísticas de Nielsen**. El diseño completo en Figma contempla ~20 pantallas; el wireframe original cubría 4.

---

## 2. Stack técnico

| Herramienta | Versión / uso |
|---|---|
| React | Vite (`react-dom`, JSX) |
| Vite | bundler y dev server (`vite.config.js`) |
| Tailwind CSS | v3, utilidades + variables CSS para temas (`tailwind.config.js`, `postcss.config.js`) |
| React Router | `react-router-dom`, enrutamiento con `createBrowserRouter` |
| lucide-react | íconos (matraz, usuarios, documento, medalla, login, etc.) |
| ESLint | linting (`eslint.config.js`) |

---

## 3. Árbol de directorios

```
igp-frontend/
├── documentacion_igp.md          # Documentación previa del equipo (revisar/fusionar con este archivo)
├── eslint.config.js
├── index.html                    # Entry HTML de Vite
├── package.json
├── package-lock.json
├── postcss.config.js             # Necesario para que Tailwind procese el CSS
├── tailwind.config.js            # content: ["./index.html", "./src/**/*.{js,jsx}"]
├── vite.config.js
├── README.md
├── public/                       # Archivos servidos tal cual, sin procesar por Vite
│   ├── favicon.svg
│   ├── icons.svg
│   └── images/
│       └── logo-una.png          # Escudo UNA Puno, referenciado como /images/logo-una.png
└── src/
    ├── main.jsx                  # Punto de entrada de React (ReactDOM.createRoot)
    ├── App.jsx                   # Envuelve la app en AuthProvider > ThesisProvider > RouterProvider
    ├── App.css                   # Residuo del template de Vite (revisar si sigue en uso)
    ├── index.css                 # @tailwind base/components/utilities + import de themes.css
    │
    ├── assets/                   # Imágenes importadas como módulo (procesadas/hasheadas por Vite)
    │   ├── hero.png
    │   ├── react.svg             # Residuo del template de Vite (candidato a borrar)
    │   └── vite.svg               # Residuo del template de Vite (candidato a borrar)
    │
    ├── styles/
    │   └── themes.css            # Variables CSS: tema claro (:root) y alto contraste (.theme-high-contrast)
    │
    ├── components/
    │   ├── ui/                   # Librería de componentes base (Heurística 4: consistencia)
    │   │   ├── Button.jsx        # variants: primary | secondary | cancel
    │   │   ├── Input.jsx         # label, error en tiempo real, aria-*, ícono opcional (icon: Icon)
    │   │   ├── Select.jsx        # dropdown con label + placeholder + error, mismo estilo que Input
    │   │   └── Card.jsx          # contenedor con título opcional
    │   └── layout/
    │       ├── MainLayout.jsx    # Layout del área logueada: Sidebar + Topbar + <Outlet/>
    │       ├── Sidebar.jsx       # Menú lateral, cambia según user.rol (tesista/asesor/jurado)
    │       ├── Topbar.jsx        # Barra superior con botón "Soporte"
    │       ├── PublicNavbar.jsx  # Navbar pública: Inicio/Investigación/Proyectos/Normativa + CTA dinámico según ruta
    │       └── PublicFooter.jsx  # Footer público de dos filas: marca+copyright / links / franja inferior
    │
    ├── context/                  # Estado global (Context API)
    │   ├── AuthContext.jsx       # user { nombre, correo, rol }, login(), logout()
    │   └── ThesisContext.jsx     # 17 etapas, etapaActual, porcentaje, completarEtapa()
    │
    ├── routes/
    │   ├── routes.jsx            # createBrowserRouter: rutas públicas + protegidas por rol
    │   └── ProtectedRoute.jsx    # Redirige a /login si no hay user; valida rolesPermitidos
    │
    ├── routes.jsx                # ⚠️ DUPLICADO — ver sección "Pendientes"
    │
    └── pages/
        ├── public/
        │   └── Home.jsx          # Landing pública (hero + stats + CTA registro/login)
        ├── auth/
        │   ├── Login.jsx         # Login de dos columnas (hero + tarjeta), selector de rol temporal, sin backend
        │   └── Register.jsx      # Registro en 3 tarjetas (Requerido/Seguridad/Adicional) con validación de campos
        ├── tesista/               # Vacío — pendiente
        ├── asesor/                 # Vacío — pendiente
        └── jurado/                 # Vacío — pendiente
```

---

## 4. Detalle por módulo

### 4.1 Configuración raíz
- **`tailwind.config.js`**: define qué archivos escanea Tailwind para generar clases (`index.html` + todo `src/**/*.{js,jsx}`).
- **`postcss.config.js`**: conecta Tailwind + Autoprefixer al pipeline de CSS.
- **`vite.config.js`**: configuración estándar de Vite para React.

### 4.2 `src/styles/themes.css`
Variables CSS que alimentan **todos** los componentes (`bg-[var(--color-bg)]`, etc.), en vez de colores fijos de Tailwind. Esto es lo que permite el tema de alto contraste (principio POUR de "Perceptible") sin tocar la lógica de los componentes: basta con aplicar la clase `.theme-high-contrast` en un elemento contenedor (ej. `<body>` o `<html>`).

Paleta actual (tema claro): azul institucional `--color-primary: #16305c` y dorado `--color-accent: #a8860a`, tomados de la landing real.

### 4.3 `src/components/ui/`
Componentes atómicos reutilizables en las ~20 pantallas. Cualquier botón, input, select o tarjeta nueva debería reutilizar estos en vez de crear estilos sueltos, para mantener Heurística 4 (consistencia).

- **`Input.jsx`** ahora acepta un ícono opcional (`icon={Mail}`, de `lucide-react`) que se renderiza dentro del campo — usado en Login (sobre, candado). El prop es opcional, así que los `Input` existentes sin ícono siguen funcionando igual.
- **`Select.jsx`** (nuevo) replica el mismo estilo visual de `Input` (borde, foco, error) pero para `<select>` — usado en Registro (campo Sexo) y reemplaza el `<select>` "a mano" que tenía Login para el rol temporal.

### 4.4 `src/components/layout/`
Dos familias de layout, porque el sitio tiene dos zonas con necesidades distintas:
- **Pública** (`PublicNavbar` + `PublicFooter`): usada en `Home.jsx`, `Login.jsx`, `Register.jsx` y futuras páginas informativas (Investigación, Proyectos, Normativa).
  - `PublicNavbar` ahora lee la ruta actual (`useLocation`) para decidir cuál CTA va resaltado como botón sólido y cuál como link de texto: en `/login` el botón sólido es "Iniciar Sesión"; en `/register` (y cualquier otra página) es "Registrarse".
  - `PublicFooter` tiene tres bloques: marca + copyright a la izquierda, links de políticas a la derecha, y una franja inferior separada con el texto "SUB UNIDAD DE PLATAFORMA DE INVESTIGACIÓN Y DESARROLLO".
- **Privada** (`MainLayout` = `Sidebar` + `Topbar` + `Outlet`): usada dentro de las rutas protegidas por rol.

### 4.5 `src/context/`
- **`AuthContext`**: guarda el usuario autenticado y su rol. Hoy `login()` es un mock local (no llama a un backend real todavía).
- **`ThesisContext`**: modela las 17 etapas normativas (Heurística 1 — visibilidad del estado), con `porcentaje` calculado automáticamente.

### 4.6 `src/routes/`
- **`ProtectedRoute.jsx`**: componente guardia que redirige a `/login` si no hay sesión, o a `/` si el rol no coincide con `rolesPermitidos`.
- **`routes.jsx`**: árbol de rutas. Actualmente registra `/`, `/login`, `/register`, y los layouts protegidos vacíos para `tesista`, `asesor` y `jurado` (sin pantallas hijas aún).

### 4.7 `src/pages/`
Organizado por perfil para que cada una de las ~20 pantallas del Figma tenga un lugar predecible:
- `pages/public/` — páginas sin login.
- `pages/auth/` — login/registro.
- `pages/tesista/`, `pages/asesor/`, `pages/jurado/` — dashboards y flujos propios de cada rol (vacíos, listos para llenarse).

---

## 5. Flujo de autenticación (estado actual)

1. Usuario entra a `/login`, llena correo/contraseña y elige un rol desde un `<select>` **temporal** (no hay backend aún).
2. `Login.jsx` llama a `login()` del `AuthContext`, que guarda `{ nombre, correo, rol }` en memoria.
3. Redirige a `/tesista/dashboard`, `/asesor/dashboard` o `/jurado/dashboard` según el rol.
4. `ProtectedRoute` valida que exista `user` y que su rol esté permitido antes de renderizar `MainLayout`.

> Cuando exista backend, el `<select>` de rol se elimina y `login()` pasa a recibir el rol directamente de la respuesta del servidor.

---

## 6. Pantallas construidas vs. pendientes

| Estado | Pantalla | Archivo |
|---|---|---|
| ✅ | Landing pública | `pages/public/Home.jsx` |
| ✅ | Login | `pages/auth/Login.jsx` |
| ✅ | Registro | `pages/auth/Register.jsx` |
| ⬜ | Dashboard Tesista (17 etapas, progreso) | `pages/tesista/` |
| ⬜ | Dashboard Asesor | `pages/asesor/` |
| ⬜ | Dashboard Jurado | `pages/jurado/` |
| ⬜ | ~14 pantallas restantes del Figma | por definir según diseño |

---

## 7. Pendientes / Known issues

1. **Archivo de rutas duplicado**: existe tanto `src/routes.jsx` como `src/routes/routes.jsx`. Verificar cuál importa `App.jsx` y eliminar el que no se use, para evitar confusión al agregar rutas nuevas. *(Sigue sin resolver.)*
2. **Residuos del template de Vite**: `App.css`, `src/assets/react.svg`, `src/assets/vite.svg` probablemente ya no se usan — candidatos a limpieza.
3. **`documentacion_igp.md`** (raíz del proyecto) ya existía antes de este archivo — conviene revisar su contenido y fusionarlo con este documento o dejar claro cuál es la fuente de verdad.
4. **Rutas informativas sin construir**: los links "Investigación", "Proyectos" y "Normativa" del `PublicNavbar`, y "Privacidad", "Términos de Uso", "Contacto", "Transparencia" del `PublicFooter`, dan 404 — son pantallas que aún no existen.
5. **Sin backend real**: `AuthContext.login()` sigue siendo un mock en memoria; el registro tampoco llama a ningún backend (`Register.jsx` solo valida en el cliente y redirige a `/login`). No hay verificación real de DNI/matrícula todavía (heurísticas H5/H9 cubiertas solo a nivel de UI).
6. **Validación de Registro es básica**: `Register.jsx` valida formato de DNI (8 dígitos), correo, longitud de contraseña y coincidencia de contraseñas — pero no verifica contra una base de datos real (ej. "el DNI no coincide con ningún estudiante registrado", mencionado en el plan de heurísticas H9).

---

## 8. Convenciones de código

- Colores siempre vía variables CSS (`var(--color-*)`), nunca hex directo en los componentes, para que el tema de alto contraste funcione en toda la app.
- Un componente de `ui/` por elemento de interfaz repetido (no duplicar botones/inputs con estilos inline).
- Cada perfil tiene su propia carpeta en `pages/`; una pantalla nueva del Figma = un archivo nuevo ahí + una entrada en `routes.jsx`.
- Rutas privadas siempre envueltas en `ProtectedRoute` con el/los rol(es) permitidos explícitos.
