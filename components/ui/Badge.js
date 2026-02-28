'use client';

const gradientMap = {
  blue: { bg: 'linear-gradient(135deg, #3b82f6, #6366f1)', text: 'white' },
  green: { bg: 'linear-gradient(135deg, #10b981, #14b8a6)', text: 'white' },
  red: { bg: 'linear-gradient(135deg, #ef4444, #f97316)', text: 'white' },
  amber: { bg: 'linear-gradient(135deg, #f59e0b, #eab308)', text: 'white' },
  purple: { bg: 'linear-gradient(135deg, #8b5cf6, #a855f7)', text: 'white' },
  indigo: { bg: 'linear-gradient(135deg, #6366f1, #818cf8)', text: 'white' },
  emerald: { bg: 'linear-gradient(135deg, #10b981, #34d399)', text: 'white' },
  sky: { bg: 'linear-gradient(135deg, #0ea5e9, #38bdf8)', text: 'white' },
  teal: { bg: 'linear-gradient(135deg, #14b8a6, #2dd4bf)', text: 'white' },
  violet: { bg: 'linear-gradient(135deg, #8b5cf6, #c084fc)', text: 'white' },
  gray: { bg: 'linear-gradient(135deg, #64748b, #94a3b8)', text: 'white' },
};

const softMap = {
  blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  green: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  red: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  amber: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
  purple: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  indigo: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
  emerald: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
  sky: 'bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300',
  teal: 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300',
  violet: 'bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300',
  gray: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
};

export default function Badge({ children, color = 'blue', variant = 'soft', className = '' }) {
  if (variant === 'gradient') {
    const grad = gradientMap[color] || gradientMap.blue;
    return (
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`}
        style={{ background: grad.bg, color: grad.text }}
      >
        {children}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${softMap[color] || softMap.blue} ${className}`}>
      {children}
    </span>
  );
}
