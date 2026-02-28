'use client';

export default function Slider({ label, value, min = 0, max = 100, step = 1, formatValue, className = '', onChange }) {
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div className={className}>
      {label && (
        <div className="flex justify-between mb-2">
          <label className="text-sm font-medium text-[var(--color-text)]">{label}</label>
          <span className="text-sm font-bold gradient-text">
            {formatValue ? formatValue(value) : value}
          </span>
        </div>
      )}
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer bg-[var(--color-bg-tertiary)]
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6
            [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white
            [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg
            [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150
            [&::-webkit-slider-thumb]:hover:scale-110 [&::-webkit-slider-thumb]:active:scale-95"
          style={{
            background: `linear-gradient(90deg, #3b82f6 0%, #8b5cf6 ${percent}%, var(--color-bg-tertiary) ${percent}%)`,
          }}
        />
        <style jsx>{`
          input[type="range"]::-webkit-slider-thumb {
            background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          }
        `}</style>
      </div>
      <div className="flex justify-between mt-1 text-xs text-[var(--color-text-muted)]">
        <span>{formatValue ? formatValue(min) : min}</span>
        <span>{formatValue ? formatValue(max) : max}</span>
      </div>
    </div>
  );
}
