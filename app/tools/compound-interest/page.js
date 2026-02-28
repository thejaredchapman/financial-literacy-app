'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, TrendingUp, Plus, Trash2 } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import useStore from '@/store/useStore';
import Card, { CardContent } from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { calculateCompoundInterest } from '@/utils/calculations';
import { formatCurrency } from '@/utils/formatters';

const SCENARIO_COLORS = [
  { contributions: '#3b82f6', interest: '#93c5fd' },
  { contributions: '#10b981', interest: '#6ee7b7' },
  { contributions: '#f59e0b', interest: '#fcd34d' },
];

const SCENARIO_GRADIENTS = [
  'linear-gradient(135deg, #3b82f6, #8b5cf6)',
  'linear-gradient(135deg, #10b981, #14b8a6)',
  'linear-gradient(135deg, #f59e0b, #f97316)',
];

const DEFAULT_SCENARIO = {
  principal: 10000,
  monthlyContribution: 500,
  annualRate: 7,
  years: 30,
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: 'rgba(15, 23, 42, 0.95)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(139, 92, 246, 0.3)',
          borderRadius: '12px',
          padding: '12px 16px',
          boxShadow: '0 8px 32px rgba(99, 102, 241, 0.2)',
        }}
      >
        <p style={{ fontSize: '13px', fontWeight: 600, color: '#e2e8f0', marginBottom: '6px' }}>
          Year {label}
        </p>
        {payload.map((entry, i) => (
          <p key={i} style={{ fontSize: '12px', color: '#94a3b8', margin: '2px 0' }}>
            <span style={{ color: entry.color, fontWeight: 600 }}>{entry.name}:</span>{' '}
            {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function CompoundInterestPage() {
  const trackTool = useStore((s) => s.trackTool);

  useEffect(() => {
    trackTool('compound-interest');
  }, [trackTool]);

  const [scenarios, setScenarios] = useState([{ ...DEFAULT_SCENARIO }]);

  const updateScenario = (index, field, value) => {
    setScenarios((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: Number(value) || 0 } : s))
    );
  };

  const addScenario = () => {
    if (scenarios.length < 3) {
      setScenarios((prev) => [...prev, { ...DEFAULT_SCENARIO }]);
    }
  };

  const removeScenario = (index) => {
    if (scenarios.length > 1) {
      setScenarios((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const results = useMemo(() => {
    return scenarios.map((s) =>
      calculateCompoundInterest({
        principal: s.principal,
        monthlyContribution: s.monthlyContribution,
        annualRate: s.annualRate,
        years: s.years,
      })
    );
  }, [scenarios]);

  // Merge data points for chart
  const chartData = useMemo(() => {
    const maxYears = Math.max(...scenarios.map((s) => s.years));
    const data = [];
    for (let year = 0; year <= maxYears; year++) {
      const point = { year };
      results.forEach((result, i) => {
        const dp = result.dataPoints.find((d) => d.year === year);
        if (dp) {
          point[`contributions_${i}`] = dp.contributions;
          point[`interest_${i}`] = dp.interest;
        }
      });
      data.push(point);
    }
    return data;
  }, [results, scenarios]);

  return (
    <div className="animate-fade-in">
      <Link
        href="/tools"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] mb-4 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Tools
      </Link>

      {/* Header with gradient icon */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
        >
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold gradient-text">
            Compound Interest Calculator
          </h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            See how your investments grow over time
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inputs */}
        <div className="space-y-4">
          {scenarios.map((scenario, index) => (
            <Card key={index} gradient={SCENARIO_GRADIENTS[index]}>
              <div className="p-4 pb-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-[var(--color-text)] flex items-center">
                    <span
                      className="inline-block w-3 h-3 rounded-full mr-2 shadow-sm"
                      style={{
                        backgroundColor: SCENARIO_COLORS[index].contributions,
                        boxShadow: `0 0 8px ${SCENARIO_COLORS[index].contributions}60`,
                      }}
                    />
                    Scenario {index + 1}
                  </h2>
                  {scenarios.length > 1 && (
                    <button
                      onClick={() => removeScenario(index)}
                      className="text-[var(--color-text-muted)] hover:text-[var(--color-danger)] transition-colors"
                      style={{ padding: '4px', borderRadius: '8px' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
              <CardContent>
                <div className="space-y-3">
                  <Input
                    label="Initial Investment"
                    type="number"
                    prefix="$"
                    value={scenario.principal}
                    onChange={(e) => updateScenario(index, 'principal', e.target.value)}
                    min={0}
                  />
                  <Input
                    label="Monthly Contribution"
                    type="number"
                    prefix="$"
                    value={scenario.monthlyContribution}
                    onChange={(e) => updateScenario(index, 'monthlyContribution', e.target.value)}
                    min={0}
                  />
                  <Input
                    label="Annual Interest Rate"
                    type="number"
                    suffix="%"
                    value={scenario.annualRate}
                    onChange={(e) => updateScenario(index, 'annualRate', e.target.value)}
                    min={0}
                    max={30}
                    step={0.1}
                  />
                  <Input
                    label="Time Period"
                    type="number"
                    suffix="years"
                    value={scenario.years}
                    onChange={(e) => updateScenario(index, 'years', e.target.value)}
                    min={1}
                    max={50}
                  />
                </div>
              </CardContent>
            </Card>
          ))}

          {scenarios.length < 3 && (
            <Button variant="outline" onClick={addScenario} className="w-full">
              <Plus size={16} />
              Add Scenario to Compare
            </Button>
          )}
        </div>

        {/* Chart & Results */}
        <div className="lg:col-span-2 space-y-4">
          <Card gradient="linear-gradient(135deg, #3b82f6, #8b5cf6)">
            <div className="p-4 pb-2">
              <h2 className="text-lg font-semibold gradient-text">Growth Over Time</h2>
            </div>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      {results.map((_, i) => (
                        <linearGradient key={`grad_interest_${i}`} id={`gradInterest${i}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={SCENARIO_COLORS[i].interest} stopOpacity={0.6} />
                          <stop offset="100%" stopColor={SCENARIO_COLORS[i].interest} stopOpacity={0.05} />
                        </linearGradient>
                      ))}
                      {results.map((_, i) => (
                        <linearGradient key={`grad_contrib_${i}`} id={`gradContrib${i}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={SCENARIO_COLORS[i].contributions} stopOpacity={0.8} />
                          <stop offset="100%" stopColor={SCENARIO_COLORS[i].contributions} stopOpacity={0.1} />
                        </linearGradient>
                      ))}
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" strokeOpacity={0.5} />
                    <XAxis
                      dataKey="year"
                      tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                      label={{
                        value: 'Years',
                        position: 'insideBottom',
                        offset: -5,
                        fill: 'var(--color-text-secondary)',
                      }}
                    />
                    <YAxis
                      tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                      tickFormatter={(v) =>
                        v >= 1000000 ? `$${(v / 1000000).toFixed(1)}M` : `$${(v / 1000).toFixed(0)}K`
                      }
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    {results.map((_, i) => (
                      <Area
                        key={`interest_${i}`}
                        type="monotone"
                        dataKey={`interest_${i}`}
                        name={`Interest${scenarios.length > 1 ? ` (${i + 1})` : ''}`}
                        stackId={`stack_${i}`}
                        stroke={SCENARIO_COLORS[i].interest}
                        fill={`url(#gradInterest${i})`}
                        fillOpacity={1}
                        strokeWidth={2}
                      />
                    ))}
                    {results.map((_, i) => (
                      <Area
                        key={`contributions_${i}`}
                        type="monotone"
                        dataKey={`contributions_${i}`}
                        name={`Contributions${scenarios.length > 1 ? ` (${i + 1})` : ''}`}
                        stackId={`stack_${i}`}
                        stroke={SCENARIO_COLORS[i].contributions}
                        fill={`url(#gradContrib${i})`}
                        fillOpacity={1}
                        strokeWidth={2}
                      />
                    ))}
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Summary Stats */}
          <div className={`grid gap-4 ${scenarios.length > 1 ? 'grid-cols-1 md:grid-cols-' + scenarios.length : 'grid-cols-3'}`}>
            {results.map((result, i) => (
              <Card key={i} gradient={SCENARIO_GRADIENTS[i]}>
                <CardContent>
                  {scenarios.length > 1 && (
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className="inline-block w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: SCENARIO_COLORS[i].contributions,
                          boxShadow: `0 0 8px ${SCENARIO_COLORS[i].contributions}60`,
                        }}
                      />
                      <span className="text-sm font-medium text-[var(--color-text)]">
                        Scenario {i + 1}
                      </span>
                    </div>
                  )}
                  <div className={scenarios.length > 1 ? 'space-y-3' : 'grid grid-cols-3 gap-4'}>
                    <div className={scenarios.length > 1 ? 'flex justify-between' : 'text-center'}>
                      <p className="text-xs text-[var(--color-text-muted)]">Final Balance</p>
                      <p
                        className="text-lg font-bold"
                        style={{
                          background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        {formatCurrency(result.finalBalance)}
                      </p>
                    </div>
                    <div className={scenarios.length > 1 ? 'flex justify-between' : 'text-center'}>
                      <p className="text-xs text-[var(--color-text-muted)]">Total Contributions</p>
                      <p
                        className="text-lg font-bold"
                        style={{
                          background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        {formatCurrency(result.totalContributions)}
                      </p>
                    </div>
                    <div className={scenarios.length > 1 ? 'flex justify-between' : 'text-center'}>
                      <p className="text-xs text-[var(--color-text-muted)]">Interest Earned</p>
                      <p
                        className="text-lg font-bold"
                        style={{
                          background: 'linear-gradient(135deg, #10b981, #14b8a6)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        {formatCurrency(result.totalInterest)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
