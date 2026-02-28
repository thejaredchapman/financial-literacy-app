'use client';

export default function Input({ label, error, prefix, suffix, className = '', ...props }) {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">
          {label}
        </label>
      )}
      <div className="relative group">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] text-sm">
            {prefix}
          </span>
        )}
        <input
          className={`w-full rounded-xl border-2 border-[var(--color-border)] bg-[var(--color-surface)]
            text-[var(--color-text)] px-3 py-2.5 text-sm
            placeholder:text-[var(--color-text-muted)]
            transition-all duration-200
            focus:outline-none focus:border-transparent
            disabled:opacity-50 disabled:cursor-not-allowed
            ${prefix ? 'pl-7' : ''} ${suffix ? 'pr-12' : ''}
            ${error
              ? 'border-[var(--color-danger)] focus:ring-2 focus:ring-[var(--color-danger)]'
              : 'focus:ring-2 focus:ring-[var(--color-primary)]'
            }`}
          style={{
            boxShadow: undefined,
          }}
          onFocus={(e) => {
            if (!error) {
              e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.15)';
            }
          }}
          onBlur={(e) => {
            e.target.style.boxShadow = 'none';
          }}
          {...props}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] text-sm">
            {suffix}
          </span>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-[var(--color-danger)]">{error}</p>}
    </div>
  );
}
