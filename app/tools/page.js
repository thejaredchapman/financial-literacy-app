'use client';

import Link from 'next/link';
import {
  Wrench,
  PieChart,
  TrendingUp,
  TrendingDown,
  Target,
  BarChart3,
  Goal,
  CheckCircle,
} from 'lucide-react';
import useStore from '@/store/useStore';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

const tools = [
  {
    name: 'Budget Calculator',
    description: 'Plan your monthly spending with the 50/30/20 rule and custom ratios.',
    href: '/tools/budget',
    icon: PieChart,
    gradient: 'linear-gradient(135deg, #10b981, #14b8a6)',
    toolKey: 'budget',
  },
  {
    name: 'Compound Interest',
    description: 'See how your investments grow over time with the power of compounding.',
    href: '/tools/compound-interest',
    icon: TrendingUp,
    gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)',
    toolKey: 'compound-interest',
  },
  {
    name: 'Debt Payoff',
    description: 'Compare snowball vs avalanche strategies to eliminate debt faster.',
    href: '/tools/debt-payoff',
    icon: TrendingDown,
    gradient: 'linear-gradient(135deg, #ef4444, #f97316)',
    toolKey: 'debt-payoff',
  },
  {
    name: 'Retirement Planner',
    description: 'Project your retirement savings and estimate your future income.',
    href: '/tools/retirement',
    icon: Target,
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    toolKey: 'retirement',
  },
  {
    name: 'Net Worth Tracker',
    description: 'Track your assets and liabilities to see your full financial picture.',
    href: '/tools/net-worth',
    icon: BarChart3,
    gradient: 'linear-gradient(135deg, #a855f7, #ec4899)',
    toolKey: 'net-worth',
  },
  {
    name: 'Savings Goals',
    description: 'Set savings targets and track your progress toward each goal.',
    href: '/tools/savings-goals',
    icon: Goal,
    gradient: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
    toolKey: 'savings-goals',
  },
];

export default function ToolsPage() {
  const trackTool = useStore((s) => s.trackTool);
  const toolsUsed = useStore((s) => s.toolsUsed);

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
          <Wrench className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Financial Tools</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Interactive calculators to help you plan and manage your finances
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const used = toolsUsed.includes(tool.toolKey);

          return (
            <Link key={tool.href} href={tool.href} onClick={() => trackTool(tool.toolKey)}>
              <Card hover className="h-full overflow-hidden group" gradient={tool.gradient}>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md transition-transform duration-200 group-hover:scale-110"
                      style={{ background: tool.gradient }}>
                      <Icon size={24} />
                    </div>
                    {used && (
                      <Badge color="green" variant="gradient">
                        <CheckCircle size={12} /> Used
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-[var(--color-text)] mb-1">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 p-4 rounded-xl border border-[var(--color-border)]"
        style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.05), rgba(139,92,246,0.05))' }}>
        <p className="text-sm text-[var(--color-text-secondary)]">
          <strong className="text-[var(--color-text)]">Tip:</strong> These calculators are for
          educational purposes. For personalized financial advice, consult a certified financial
          planner.
        </p>
      </div>
    </div>
  );
}
