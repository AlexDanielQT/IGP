export default function Select({ label, id, value, onChange, options, placeholder = 'Seleccione...', error, required = false }) {
  return (
    <div className="flex flex-col gap-1 mb-4">
      {label && <label htmlFor={id} className="text-sm font-medium text-[var(--color-text)]">{label}</label>}
      <select
        id={id} value={value} onChange={onChange} required={required}
        aria-invalid={!!error}
        className={`w-full min-h-[44px] px-3 py-2 rounded-md border bg-[var(--color-bg)] text-[var(--color-text)]
          ${error ? 'border-[var(--color-error)]' : 'border-[var(--color-border)]'}
          focus:outline-none focus:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]`}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <span className="text-sm text-[var(--color-error)]">{error}</span>}
    </div>
  );
}
