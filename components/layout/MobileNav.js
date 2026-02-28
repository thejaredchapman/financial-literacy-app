'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpen,
  HelpCircle,
  Wrench,
  ClipboardList,
  Trophy,
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Home', icon: LayoutDashboard },
  { href: '/learn', label: 'Learn', icon: BookOpen },
  { href: '/quizzes', label: 'Quiz', icon: HelpCircle },
  { href: '/tools', label: 'Tools', icon: Wrench },
  { href: '/plan', label: 'Plan', icon: ClipboardList },
  { href: '/progress', label: 'Progress', icon: Trophy },
];

export default function MobileNav() {
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass border-t border-[var(--color-border)]">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200
                ${active ? 'text-white scale-105' : 'text-[var(--color-text-muted)] active:scale-95'}`}
              style={active ? {
                background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
              } : undefined}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
