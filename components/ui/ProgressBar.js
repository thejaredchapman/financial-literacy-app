'use client';

export default function ProgressBar({
  value = 0,
  max = 100,
  color,
  gradient,
  size = 'md',
  label,
  showPercent = true,
  className = '',
}) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };
  const fillGradient = gradient || (color ? undefined : 'linear-gradient(90deg, #3b82f6, #8b5cf6)');

  return (
    <div className={className}>
      {label && (
        <div className="flex justify-between mb-1 text-sm">
          <span className="text-[var(--color-text-secondary)]">{label}</span>
          {showPercent && (
            <span className="text-[var(--color-text-secondary)] font-medium">{Math.round(percent)}%</span>
          )}
        </div>
      )}
      <div className={`w-full ${heights[size]} bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden`}>
        <div
          className={`${heights[size]} rounded-full transition-all duration-700 ease-out relative`}
          style={{
            width: `${percent}%`,
            background: fillGradient || color,
          }}
        >
          {percent > 0 && (
            <div
              className="absolute inset-0 rounded-full opacity-40"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 2s linear infinite',
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
