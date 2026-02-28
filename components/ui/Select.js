'use client';

export default function Select({ label, options = [], error, className = '', ...props }) {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">
          {label}
        </label>
      )}
      <select
        className={`w-full rounded-xl border-2 border-[var(--color-border)] bg-[var(--color-surface)]
          text-[var(--color-text)] px-3 py-2.5 text-sm
          transition-all duration-200
          focus:outline-none focus:border-transparent focus:ring-2 focus:ring-[var(--color-primary)]
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? 'border-[var(--color-danger)] focus:ring-[var(--color-danger)]' : ''}`}
        onFocus={(e) => {
          if (!error) {
            e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.15)';
          }
        }}
        onBlur={(e) => {
          e.target.style.boxShadow = 'none';
        }}
        {...props}
      >
        <option value="">Select...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-[var(--color-danger)]">{error}</p>}
    </div>
  );
}
