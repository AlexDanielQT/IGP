import { useEffect, useRef, useState } from 'react';
import { Palette, Check, ChevronDown } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

// Vista previa de cada tema: [primario, acento, fondo].
// Deben reflejar los valores reales de src/styles/themes.css — si cambias
// una paleta allá, actualiza también estos hex.
const PREVIEW_COLORS = {
  light: ['#16305c', '#a8860a', '#ffffff'],
  dark: ['#6d9eeb', '#e0b84b', '#121417'],
  'high-contrast': ['#ffff00', '#00ffff', '#000000'],
  protanopia: ['#0072b2', '#e69f00', '#ffffff'],
  deuteranopia: ['#0072b2', '#e69f00', '#ffffff'],
  tritanopia: ['#b3001b', '#e8590c', '#ffffff'],
};

export default function ThemeSwitcher() {
  const { theme, setTheme, themes } = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  // Patrón "disclosure": cierra al hacer click afuera o presionar Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const current = themes.find((t) => t.value === theme);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Seleccionar tema visual"
        className="flex items-center gap-2 pl-2.5 pr-2 py-1.5 rounded-full border border-[var(--color-border)]
          bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-primary)] transition-colors
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
      >
        <Palette size={15} className="text-[var(--color-text-secondary)]" aria-hidden="true" />
        <span className="text-sm font-medium hidden sm:inline">{current?.label}</span>
        <ChevronDown
          size={14}
          className={`text-[var(--color-text-secondary)] transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-60 max-w-[calc(100vw-2rem)] rounded-xl border border-[var(--color-border)]
            bg-[var(--color-bg)] shadow-lg overflow-hidden z-50 py-1"
        >
          {themes.map((t) => {
            const isActive = t.value === theme;
            const colors = PREVIEW_COLORS[t.value] ?? [];
            return (
              <button
                key={t.value}
                type="button"
                aria-current={isActive}
                onClick={() => {
                  setTheme(t.value);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors hover:bg-[var(--color-bg-secondary)]
                  ${isActive ? 'text-[var(--color-primary)] font-semibold' : 'text-[var(--color-text)]'}`}
              >
                <span className="flex -space-x-1.5 shrink-0" aria-hidden="true">
                  {colors.map((c, i) => (
                    <span
                      key={i}
                      className="h-4 w-4 rounded-full border-2 border-[var(--color-bg)]"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </span>
                <span className="flex-1 leading-snug">{t.label}</span>
                {isActive && <Check size={16} className="shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
