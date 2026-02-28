'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, Heart, ListChecks, PieChart, TrendingDown, Shield,
  BarChart3, Target, Receipt, Building2, Users, BookOpen, Printer
} from 'lucide-react';
import {
  PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Tooltip,
  LineChart, Line, CartesianGrid, XAxis, YAxis,
} from 'recharts';
import useStore from '@/store/useStore';
import Card, { CardHeader, CardContent } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import Button from '@/components/ui/Button';
import { formatCurrency, formatPercent, formatMonths } from '@/utils/formatters';
import { modules } from '@/data/modules';

const PIE_COLORS = ['#ef4444', '#f59e0b', '#10b981'];
const ALLOC_COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

const SECTION_ICONS = {
  health: { icon: Heart, gradient: 'linear-gradient(135deg, #ef4444, #ec4899)' },
  actions: { icon: ListChecks, gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)' },
  budget: { icon: PieChart, gradient: 'linear-gradient(135deg, #10b981, #14b8a6)' },
  debt: { icon: TrendingDown, gradient: 'linear-gradient(135deg, #ef4444, #f97316)' },
  emergency: { icon: Shield, gradient: 'linear-gradient(135deg, #f59e0b, #eab308)' },
  invest: { icon: BarChart3, gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)' },
  tax: { icon: Receipt, gradient: 'linear-gradient(135deg, #64748b, #475569)' },
  programs: { icon: Building2, gradient: 'linear-gradient(135deg, #06b6d4, #0ea5e9)' },
  community: { icon: Users, gradient: 'linear-gradient(135deg, #ec4899, #f472b6)' },
  learn: { icon: BookOpen, gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' },
};

function SectionHeader({ sectionKey, title }) {
  const { icon: Icon, gradient } = SECTION_ICONS[sectionKey] || SECTION_ICONS.actions;
  return (
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
        style={{ background: gradient }}>
        <Icon size={18} />
      </div>
      <h2 className="text-lg font-bold text-[var(--color-text)]">{title}</h2>
    </div>
  );
}

export default function PlanResultsPage() {
  const router = useRouter();
  const planResults = useStore((s) => s.planResults);

  if (!planResults) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
          <Target className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-xl font-bold text-[var(--color-text)] mb-2">No Plan Generated Yet</h2>
        <p className="text-[var(--color-text-secondary)] mb-4">Complete the questionnaire to get your personalized plan.</p>
        <Link href="/plan">
          <Button>Create Your Plan</Button>
        </Link>
      </div>
    );
  }

  const r = planResults;

  const budgetPieData = [
    { name: 'Needs', value: r.budget.needs, pct: r.budget.ratios.needs },
    { name: 'Wants', value: r.budget.wants, pct: r.budget.ratios.wants },
    { name: 'Savings', value: r.budget.savings, pct: r.budget.ratios.savings },
  ];

  const allocData = [
    { name: 'US Stocks', value: r.investments.allocation.stocks.domestic },
    { name: "Int'l Stocks", value: r.investments.allocation.stocks.international },
    { name: 'Emerging', value: r.investments.allocation.stocks.emerging },
    { name: 'Gov Bonds', value: r.investments.allocation.bonds.government },
    { name: 'Corp Bonds', value: r.investments.allocation.bonds.corporate },
    { name: 'TIPS', value: r.investments.allocation.bonds.tips },
  ];

  const scoreColor = r.healthScore >= 70 ? '#10b981' : r.healthScore >= 40 ? '#f59e0b' : '#ef4444';

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6 no-print">
        <Link href="/plan" className="inline-flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors">
          <ArrowLeft size={16} /> Back to questionnaire
        </Link>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Printer size={16} /> Print
        </Button>
      </div>

      <h1 className="text-2xl font-bold text-[var(--color-text)] mb-6">Your Personalized Financial Plan</h1>

      <div className="grid gap-6">
        {/* Health Score */}
        <Card gradient={`linear-gradient(135deg, ${scoreColor}, ${scoreColor}88)`}>
          <CardHeader><SectionHeader sectionKey="health" title="Financial Health Score" /></CardHeader>
          <CardContent>
            <div className="flex items-center gap-6">
              <div className="relative w-28 h-28 shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-bg-tertiary)" strokeWidth="8" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke={scoreColor} strokeWidth="8" strokeLinecap="round"
                    style={{ strokeDasharray: `${r.healthScore * 2.64} 264`, transition: 'stroke-dasharray 1s ease-out' }} />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold" style={{ color: scoreColor }}>{r.healthScore}</span>
                  <span className="text-xs text-[var(--color-text-muted)]">/100</span>
                </div>
              </div>
              <div>
                <Badge color={r.healthScore >= 60 ? 'green' : r.healthScore >= 40 ? 'amber' : 'red'} variant="gradient">
                  {r.healthLabel.label}
                </Badge>
                <p className="text-sm text-[var(--color-text-secondary)] mt-2">
                  {r.healthScore >= 80 ? "You're in excellent financial shape! Keep up the great work." :
                   r.healthScore >= 60 ? "You're on a good track. Focus on the action steps below to improve." :
                   r.healthScore >= 40 ? "There's room for improvement. Follow the steps below to build a stronger foundation." :
                   "Let's build a plan to improve your financial health. Every step counts!"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Steps */}
        <Card gradient="linear-gradient(135deg, #3b82f6, #6366f1)">
          <CardHeader><SectionHeader sectionKey="actions" title="Priority Action Steps" /></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {r.actionSteps.map((step, i) => (
                <div key={i} className="flex gap-3 p-4 rounded-xl transition-colors hover:bg-[var(--color-bg-tertiary)]"
                  style={{ background: 'var(--color-bg-secondary)' }}>
                  <span className="w-8 h-8 rounded-xl text-white text-sm flex items-center justify-center shrink-0 font-bold"
                    style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--color-text)]">{step.title}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Budget */}
        <Card gradient="linear-gradient(135deg, #10b981, #14b8a6)">
          <CardHeader><SectionHeader sectionKey="budget" title="Recommended Budget" /></CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPie>
                    <Pie data={budgetPieData} cx="50%" cy="50%" outerRadius={80} dataKey="value"
                      label={({ name, pct }) => `${name} ${Math.round(pct * 100)}%`}>
                      {budgetPieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                    </Pie>
                    <Tooltip formatter={(val) => formatCurrency(val)} />
                  </RechartsPie>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Needs', value: r.budget.needs, color: PIE_COLORS[0], detail: r.budget.needsDetail },
                  { label: 'Wants', value: r.budget.wants, color: PIE_COLORS[1], detail: r.budget.wantsDetail },
                  { label: 'Savings', value: r.budget.savings, color: PIE_COLORS[2], detail: r.budget.savingsDetail },
                ].map((cat) => (
                  <div key={cat.label}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                        <span className="text-sm font-bold text-[var(--color-text)]">{cat.label}</span>
                      </div>
                      <span className="text-sm font-bold">{formatCurrency(cat.value)}/mo</span>
                    </div>
                    <div className="pl-5 space-y-0.5">
                      {Object.entries(cat.detail).map(([k, v]) => (
                        <div key={k} className="flex justify-between text-xs text-[var(--color-text-muted)]">
                          <span className="capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                          <span>{formatCurrency(v)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Debt Strategy */}
        {r.debt.totalDebt > 0 && (
          <Card gradient="linear-gradient(135deg, #ef4444, #f97316)">
            <CardHeader><SectionHeader sectionKey="debt" title="Debt Payoff Strategy" /></CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="p-4 rounded-xl" style={{ background: 'var(--color-bg-secondary)' }}>
                  <p className="text-xs text-[var(--color-text-muted)]">Total Debt</p>
                  <p className="text-xl font-bold text-[var(--color-text)]">{formatCurrency(r.debt.totalDebt)}</p>
                </div>
                <div className="p-4 rounded-xl" style={{ background: 'var(--color-bg-secondary)' }}>
                  <p className="text-xs text-[var(--color-text-muted)]">Debt-to-Income</p>
                  <p className="text-xl font-bold text-[var(--color-text)]">{formatPercent(r.debt.dti * 100)}</p>
                  <Badge color={r.debt.dtiLevel === 'healthy' ? 'green' : r.debt.dtiLevel === 'manageable' ? 'amber' : 'red'}>
                    {r.debt.dtiLevel}
                  </Badge>
                </div>
              </div>

              <p className="text-sm text-[var(--color-text-secondary)] mb-3">
                <strong>Recommended strategy:</strong> {r.debt.strategy === 'avalanche' ? 'Debt Avalanche' : 'Debt Snowball'} with {formatCurrency(r.debt.extraPayment)}/month extra payments.
              </p>

              {r.debt.snowball && r.debt.avalanche && (
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  {[
                    { key: 'snowball', label: 'Snowball Method', data: r.debt.snowball },
                    { key: 'avalanche', label: 'Avalanche Method', data: r.debt.avalanche },
                  ].map(({ key, label, data: d }) => (
                    <div key={key} className={`p-4 rounded-xl border-2 transition-all ${r.debt.strategy === key
                      ? 'border-transparent shadow-md'
                      : 'border-[var(--color-border)]'}`}
                      style={r.debt.strategy === key ? {
                        background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))',
                        borderColor: '#6366f1',
                      } : undefined}>
                      <h4 className="font-bold text-sm mb-1 text-[var(--color-text)]">{label}</h4>
                      {r.debt.strategy === key && <Badge color="blue" variant="gradient" className="mb-1">Recommended</Badge>}
                      <p className="text-xs text-[var(--color-text-secondary)]">{formatMonths(d.months)} to debt-free</p>
                      <p className="text-xs text-[var(--color-text-muted)]">Total interest: {formatCurrency(d.totalInterest)}</p>
                    </div>
                  ))}
                </div>
              )}

              {r.debt.avalanche && r.debt.avalanche.timeline.length > 1 && (
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={r.debt.avalanche.timeline.filter((_, i) => i % 3 === 0)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                      <Tooltip formatter={(v) => formatCurrency(v)} />
                      <Line type="monotone" dataKey="totalBalance" stroke="#6366f1" strokeWidth={2} dot={false} name="Remaining Balance" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Emergency Fund */}
        <Card gradient="linear-gradient(135deg, #f59e0b, #eab308)">
          <CardHeader><SectionHeader sectionKey="emergency" title="Emergency Fund" /></CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              {[
                { label: `Target (${r.emergencyFund.targetMonths} months)`, value: formatCurrency(r.emergencyFund.target) },
                { label: 'Current Savings', value: formatCurrency(r.emergencyFund.current) },
                { label: 'Monthly Target', value: formatCurrency(r.emergencyFund.monthlyTarget) },
              ].map(({ label, value }) => (
                <div key={label} className="p-4 rounded-xl" style={{ background: 'var(--color-bg-secondary)' }}>
                  <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
                  <p className="text-lg font-bold text-[var(--color-text)]">{value}</p>
                </div>
              ))}
            </div>
            <ProgressBar value={r.emergencyFund.progress} max={100} label="Progress" gradient="linear-gradient(90deg, #f59e0b, #10b981)" />
          </CardContent>
        </Card>

        {/* Investment Allocation */}
        <Card gradient="linear-gradient(135deg, #8b5cf6, #a855f7)">
          <CardHeader><SectionHeader sectionKey="invest" title="Recommended Investment Allocation" /></CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPie>
                    <Pie data={allocData} cx="50%" cy="50%" outerRadius={80} dataKey="value"
                      label={({ name, value }) => `${name} ${value}%`}>
                      {allocData.map((_, i) => <Cell key={i} fill={ALLOC_COLORS[i]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => `${v}%`} />
                  </RechartsPie>
                </ResponsiveContainer>
              </div>
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-3">
                  Stocks: {r.investments.allocation.stocks.total}% | Bonds: {r.investments.allocation.bonds.total}%
                </p>
                <div className="space-y-3">
                  <div className="p-4 rounded-xl" style={{ background: 'var(--color-bg-secondary)' }}>
                    <p className="text-xs text-[var(--color-text-muted)]">Recommended Monthly</p>
                    <p className="text-lg font-bold text-[var(--color-text)]">{formatCurrency(r.investments.retirement.monthly)}</p>
                  </div>
                  <div className="p-4 rounded-xl" style={{ background: 'var(--color-bg-secondary)' }}>
                    <p className="text-xs text-[var(--color-text-muted)]">On Track for Retirement?</p>
                    <Badge color={r.investments.retirement.onTrack ? 'green' : 'amber'} variant="gradient">
                      {r.investments.retirement.onTrack ? 'On Track' : 'Behind - Increase Contributions'}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tax Strategies */}
        {r.taxStrategies.length > 0 && (
          <Card gradient="linear-gradient(135deg, #64748b, #475569)">
            <CardHeader><SectionHeader sectionKey="tax" title="Tax Optimization Strategies" /></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {r.taxStrategies.map((strategy, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl" style={{ background: 'var(--color-bg-secondary)' }}>
                    <Badge color={strategy.impact === 'high' ? 'green' : 'amber'} variant="gradient">{strategy.impact}</Badge>
                    <div>
                      <h4 className="text-sm font-bold text-[var(--color-text)]">{strategy.title}</h4>
                      <p className="text-sm text-[var(--color-text-secondary)]">{strategy.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Eligible Programs */}
        {r.eligiblePrograms.length > 0 && (
          <Card gradient="linear-gradient(135deg, #06b6d4, #0ea5e9)">
            <CardHeader><SectionHeader sectionKey="programs" title="Programs You May Qualify For" /></CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-3">
                {r.eligiblePrograms.slice(0, 8).map((prog) => (
                  <div key={prog.id} className="p-4 rounded-xl border border-[var(--color-border)] hover:shadow-md transition-shadow">
                    <h4 className="text-sm font-bold text-[var(--color-text)]">{prog.name}</h4>
                    <p className="text-xs text-[var(--color-text-secondary)] mt-1 line-clamp-2">{prog.description}</p>
                    {prog.website && (
                      <a href={prog.website} target="_blank" rel="noopener noreferrer"
                        className="text-xs text-[var(--color-primary)] hover:underline mt-1.5 inline-block font-medium">
                        Learn more
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Community Resources */}
        {r.communityResources.length > 0 && (
          <Card gradient="linear-gradient(135deg, #ec4899, #f472b6)">
            <CardHeader><SectionHeader sectionKey="community" title="Community Resources" /></CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-3">
                {r.communityResources.slice(0, 6).map((res) => (
                  <div key={res.id} className="p-4 rounded-xl border border-[var(--color-border)] hover:shadow-md transition-shadow">
                    <h4 className="text-sm font-bold text-[var(--color-text)]">{res.name}</h4>
                    <p className="text-xs text-[var(--color-text-secondary)] mt-1 line-clamp-2">{res.description}</p>
                    <a href={res.website} target="_blank" rel="noopener noreferrer"
                      className="text-xs text-[var(--color-primary)] hover:underline mt-1.5 inline-block font-medium">
                      Visit website
                    </a>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recommended Modules */}
        {r.recommendedModules.length > 0 && (
          <Card gradient="linear-gradient(135deg, #3b82f6, #8b5cf6)">
            <CardHeader><SectionHeader sectionKey="learn" title="Recommended Learning" /></CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-3">
                {r.recommendedModules.map((modId) => {
                  const mod = modules.find((m) => m.id === modId);
                  if (!mod) return null;
                  return (
                    <Link key={modId} href={`/learn/${modId}`}
                      className="p-4 rounded-xl border border-[var(--color-border)] hover:shadow-md hover:-translate-y-0.5 transition-all">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0"
                          style={{ background: mod.gradient }}>
                          <BookOpen size={14} />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[var(--color-text)]">{mod.title}</h4>
                          <p className="text-xs text-[var(--color-text-secondary)] mt-0.5 line-clamp-1">{mod.description}</p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
