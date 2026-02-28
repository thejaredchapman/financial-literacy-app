'use client';

export default function Card({ children, className = '', hover = false, gradient, onClick }) {
  return (
    <div
      className={`relative rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]
        ${hover ? 'transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer' : ''}
        ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {gradient && (
        <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl" style={{ background: gradient }} />
      )}
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return <div className={`p-4 pb-2 ${className}`}>{children}</div>;
}

export function CardContent({ children, className = '' }) {
  return <div className={`p-4 pt-2 ${className}`}>{children}</div>;
}
