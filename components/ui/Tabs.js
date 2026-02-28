'use client';

import { useState } from 'react';

export default function Tabs({ tabs, defaultTab = 0, className = '' }) {
  const [active, setActive] = useState(defaultTab);

  return (
    <div className={className}>
      <div className="flex gap-1 p-1 rounded-xl bg-[var(--color-bg-tertiary)] overflow-x-auto">
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`px-4 py-2 text-sm font-medium whitespace-nowrap rounded-lg transition-all duration-200
              ${active === i
                ? 'text-white shadow-md'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
              }`}
            style={active === i ? {
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            } : undefined}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="pt-4 animate-fade-in">{tabs[active]?.content}</div>
    </div>
  );
}
