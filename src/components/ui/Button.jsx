export default function Button({ children, variant = 'primary', type = 'button', disabled = false, onClick, className = '' }) {
  const base = 'px-4 py-2 rounded-md font-medium transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]';  const variants = {
    primary: 'bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:opacity-90',
    secondary: 'bg-transparent border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-bg-secondary)]',
    cancel: 'bg-transparent text-[var(--color-error)] hover:bg-[var(--color-error-bg)]',
  };
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}
