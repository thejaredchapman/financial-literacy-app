'use client';

const variantStyles = {
  primary: {
    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    hoverShadow: '0 4px 15px rgba(99, 102, 241, 0.4)',
  },
  success: {
    background: 'linear-gradient(135deg, #10b981, #14b8a6)',
    hoverShadow: '0 4px 15px rgba(16, 185, 129, 0.4)',
  },
  danger: {
    background: 'linear-gradient(135deg, #ef4444, #f97316)',
    hoverShadow: '0 4px 15px rgba(239, 68, 68, 0.4)',
  },
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  ...props
}) {
  const gradientVariant = variantStyles[variant];
  const isGradient = !!gradientVariant;

  const flatVariants = {
    secondary: 'bg-[var(--color-bg-tertiary)] text-[var(--color-text)] hover:bg-[var(--color-border)]',
    outline: 'border-2 border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]',
    ghost: 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text)]',
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold
        transition-all duration-200 ease-out
        hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2
        disabled:opacity-50 disabled:pointer-events-none disabled:translate-y-0
        ${isGradient ? 'text-white' : flatVariants[variant] || ''}
        ${sizes[size]} ${className}`}
      style={isGradient ? { background: gradientVariant.background } : undefined}
      disabled={disabled}
      onMouseEnter={(e) => {
        if (isGradient && !disabled) e.currentTarget.style.boxShadow = gradientVariant.hoverShadow;
      }}
      onMouseLeave={(e) => {
        if (isGradient) e.currentTarget.style.boxShadow = 'none';
      }}
      {...props}
    >
      {children}
    </button>
  );
}
