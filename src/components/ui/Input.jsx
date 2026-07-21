export default function Input({ label, id, type = 'text', value, onChange, error, placeholder, required = false, icon: Icon }) {
  return (
    <div className="flex flex-col gap-1 mb-4">
      {label && <label htmlFor={id} className="text-sm font-medium text-[var(--color-text)]">{label}</label>}
      <div className="relative">
        {Icon && (
          <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]" />
        )}
        <input
          id={id} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}
          aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full min-h-[44px] ${Icon ? 'pl-9' : 'pl-3'} pr-3 py-2 rounded-md border bg-[var(--color-bg)] text-[var(--color-text)]
            ${error ? 'border-[var(--color-error)]' : 'border-[var(--color-border)]'}
            focus:outline-none focus:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]`}
        />
      </div>
      {error && <span id={`${id}-error`} className="text-sm text-[var(--color-error)]">{error}</span>}
    </div>
  );
}
