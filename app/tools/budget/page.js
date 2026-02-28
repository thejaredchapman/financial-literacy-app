'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, PieChart as PieChartIcon } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import useStore from '@/store/useStore';
import Card, { CardContent } from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Slider from '@/components/ui/Slider';
import { calculateBudget } from '@/utils/calculations';
import { formatCurrency } from '@/utils/formatters';

const COLORS = {
  needs: '#10b981',
  wants: '#8b5cf6',
  savings: '#3b82f6',
};

const CATEGORY_BREAKDOWN = {
  needs: [
    { name: 'Housing', percent: 30 },
    { name: 'Utilities', percent: 15 },
    { name: 'Groceries', percent: 25 },
    { name: 'Transportation', percent: 15 },
    { name: 'Insurance', percent: 10 },
    { name: 'Minimum Payments', percent: 5 },
  ],
  wants: [
    { name: 'Dining Out', percent: 25 },
    { name: 'Entertainment', percent: 20 },
    { name: 'Shopping', percent: 20 },
    { name: 'Subscriptions', percent: 15 },
    { name: 'Hobbies', percent: 10 },
    { name: 'Personal Care', percent: 10 },
  ],
  savings: [
    { name: 'Emergency Fund', percent: 30 },
    { name: 'Retirement (401k/IRA)', percent: 35 },
    { name: 'Investments', percent: 20 },
    { name: 'Debt Payoff (Extra)', percent: 15 },
  ],
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl p-3 shadow-lg backdrop-blur-sm border border-white/10"
        style={{ background: 'linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.95))' }}
      >
        <p className="text-sm font-bold text-white">{payload[0].name}</p>
        <p className="text-sm text-emerald-300">
          {formatCurrency(payload[0].value)} ({payload[0].payload.percent}%)
        </p>
      </div>
    );
  }
  return null;
};

export default function BudgetPage() {
  const trackTool = useStore((s) => s.trackTool);

  useEffect(() => {
    trackTool('budget');
  }, [trackTool]);

  const [income, setIncome] = useState(5000);
  const [needsPercent, setNeedsPercent] = useState(50);
  const [wantsPercent, setWantsPercent] = useState(30);
  const [savingsPercent, setSavingsPercent] = useState(20);

  const handleNeedsChange = (val) => {
    setNeedsPercent(val);
    const remaining = 100 - val;
    const ratio = wantsPercent + savingsPercent > 0
      ? wantsPercent / (wantsPercent + savingsPercent)
      : 0.6;
    setWantsPercent(Math.round(remaining * ratio));
    setSavingsPercent(remaining - Math.round(remaining * ratio));
  };

  const handleWantsChange = (val) => {
    setWantsPercent(val);
    const remaining = 100 - val;
    const ratio = needsPercent + savingsPercent > 0
      ? needsPercent / (needsPercent + savingsPercent)
      : 0.7;
    setNeedsPercent(Math.round(remaining * ratio));
    setSavingsPercent(remaining - Math.round(remaining * ratio));
  };

  const handleSavingsChange = (val) => {
    setSavingsPercent(val);
    const remaining = 100 - val;
    const ratio = needsPercent + wantsPercent > 0
      ? needsPercent / (needsPercent + wantsPercent)
      : 0.6;
    setNeedsPercent(Math.round(remaining * ratio));
    setWantsPercent(remaining - Math.round(remaining * ratio));
  };

  const budget = useMemo(() => {
    return calculateBudget(income, {
      needs: needsPercent / 100,
      wants: wantsPercent / 100,
      savings: savingsPercent / 100,
    });
  }, [income, needsPercent, wantsPercent, savingsPercent]);

  const pieData = [
    { name: 'Needs', value: budget.needs, percent: needsPercent },
    { name: 'Wants', value: budget.wants, percent: wantsPercent },
    { name: 'Savings', value: budget.savings, percent: savingsPercent },
  ];

  const pieColors = [COLORS.needs, COLORS.wants, COLORS.savings];

  return (
    <div className="animate-fade-in">
      {/* Back Link */}
      <Link
        href="/tools"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] mb-6 transition-all duration-300 group"
      >
        <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
        Back to Tools
      </Link>

      {/* Header */}
      <div className="flex items-center gap-4 mb-8 animate-fade-in">
        <div
          className="p-3 rounded-xl shadow-lg"
          style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
        >
          <PieChartIcon size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold gradient-text">Budget Calculator</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">
            Plan your spending with the 50/30/20 rule
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-5">
          {/* Monthly Income Card */}
          <Card gradient="linear-gradient(90deg, #10b981, #059669)" className="animate-fade-in">
            <CardContent>
              <h2 className="text-lg font-bold text-[var(--color-text)] mb-3">Monthly Income</h2>
              <Input
                label="After-tax income"
                type="number"
                prefix="$"
                value={income}
                onChange={(e) => setIncome(Number(e.target.value) || 0)}
                min={0}
              />
            </CardContent>
          </Card>

          {/* Sliders Card */}
          <Card gradient="linear-gradient(90deg, #8b5cf6, #6d28d9)" className="animate-fade-in">
            <CardContent>
              <h2 className="text-lg font-bold text-[var(--color-text)] mb-1">
                Customize Percentages
              </h2>
              <p className="text-xs text-[var(--color-text-muted)] mb-5">
                Adjust one slider and the others will rebalance automatically
              </p>
              <div className="space-y-5">
                <Slider
                  label="Needs"
                  value={needsPercent}
                  min={0}
                  max={100}
                  step={1}
                  formatValue={(v) => `${v}%`}
                  onChange={handleNeedsChange}
                />
                <Slider
                  label="Wants"
                  value={wantsPercent}
                  min={0}
                  max={100}
                  step={1}
                  formatValue={(v) => `${v}%`}
                  onChange={handleWantsChange}
                />
                <Slider
                  label="Savings"
                  value={savingsPercent}
                  min={0}
                  max={100}
                  step={1}
                  formatValue={(v) => `${v}%`}
                  onChange={handleSavingsChange}
                />
              </div>
            </CardContent>
          </Card>

          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Needs', value: budget.needs, color: COLORS.needs, pct: needsPercent, gradient: 'linear-gradient(135deg, #10b981, #059669)' },
              { label: 'Wants', value: budget.wants, color: COLORS.wants, pct: wantsPercent, gradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' },
              { label: 'Savings', value: budget.savings, color: COLORS.savings, pct: savingsPercent, gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)' },
            ].map((item) => (
              <Card key={item.label} className="animate-fade-in overflow-hidden">
                <div className="p-4 text-center relative">
                  <div
                    className="w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center shadow-lg"
                    style={{ background: item.gradient }}
                  >
                    <span className="text-white text-xs font-extrabold">{item.pct}%</span>
                  </div>
                  <p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-xl font-extrabold mt-1" style={{ color: item.color }}>
                    {formatCurrency(item.value)}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Chart & Breakdown */}
        <div className="space-y-5">
          {/* Pie Chart Card */}
          <Card gradient="linear-gradient(90deg, #3b82f6, #8b5cf6, #10b981)" className="animate-fade-in">
            <CardContent>
              <h2 className="text-lg font-bold text-[var(--color-text)] mb-3">Budget Breakdown</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={pieColors[index]}
                          stroke="none"
                          style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.3))' }}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      formatter={(value) => (
                        <span className="text-sm font-semibold text-[var(--color-text)]">{value}</span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Category Breakdowns */}
          {[
            { key: 'needs', label: 'Needs', amount: budget.needs, color: COLORS.needs, gradient: 'linear-gradient(90deg, #10b981, #059669)' },
            { key: 'wants', label: 'Wants', amount: budget.wants, color: COLORS.wants, gradient: 'linear-gradient(90deg, #8b5cf6, #6d28d9)' },
            { key: 'savings', label: 'Savings & Debt', amount: budget.savings, color: COLORS.savings, gradient: 'linear-gradient(90deg, #3b82f6, #2563eb)' },
          ].map((section) => (
            <Card key={section.key} gradient={section.gradient} className="animate-fade-in">
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shadow-md"
                    style={{ background: section.gradient }}
                  >
                    <div className="w-3 h-3 rounded-full bg-white/90" />
                  </div>
                  <h3 className="text-sm font-bold text-[var(--color-text)]">
                    {section.label} &mdash;{' '}
                    <span style={{ color: section.color }}>{formatCurrency(section.amount)}</span>
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {CATEGORY_BREAKDOWN[section.key].map((cat) => {
                    const catAmount = Math.round(section.amount * (cat.percent / 100));
                    return (
                      <div key={cat.name} className="flex items-center justify-between text-sm">
                        <span className="text-[var(--color-text-secondary)] font-medium">{cat.name}</span>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1.5">
                            <div className="w-16 h-1.5 rounded-full bg-[var(--color-bg-tertiary)] overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${cat.percent}%`,
                                  background: section.gradient,
                                }}
                              />
                            </div>
                            <span className="text-[var(--color-text-muted)] text-xs font-semibold w-8 text-right">
                              {cat.percent}%
                            </span>
                          </div>
                          <span className="font-bold text-[var(--color-text)] w-20 text-right">
                            {formatCurrency(catAmount)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
