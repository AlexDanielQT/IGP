export default function Card({ title, children, className = '' }) {
  return (
    <div className={`rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4 ${className}`}>
      {title && <h3 className="font-semibold text-[var(--color-text)] mb-2">{title}</h3>}
      {children}
    </div>
  );
}
