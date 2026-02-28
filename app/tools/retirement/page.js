'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, Target, CheckCircle, AlertTriangle } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts';
import useStore from '@/store/useStore';
import Card, { CardHeader, CardContent } from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Slider from '@/components/ui/Slider';
import { calculateRetirement } from '@/utils/calculations';
import { formatCurrency } from '@/utils/formatters';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl border border-[var(--color-border)] p-3 shadow-lg"
        style={{
          background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.12))',
          backdropFilter: 'blur(12px)',
        }}
      >
        <p className="text-sm font-bold text-[var(--color-text)] mb-1">Age {label}</p>
        {payload.map((entry, i) => (
          <p key={i} className="text-xs text-[var(--color-text-secondary)]">
            <span style={{ color: entry.color, fontWeight: 600 }}>{entry.name}:</span>{' '}
            {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function RetirementPage() {
  const trackTool = useStore((s) => s.trackTool);

  useEffect(() => {
    trackTool('retirement');
  }, [trackTool]);

  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(65);
  const [currentSavings, setCurrentSavings] = useState(50000);
  const [monthlyContribution, setMonthlyContribution] = useState(1000);
  const [annualReturn, setAnnualReturn] = useState(7);

  const result = useMemo(() => {
    if (retirementAge <= currentAge) return null;
    return calculateRetirement({
      currentAge,
      retirementAge,
      currentSavings,
      monthlyContribution,
      annualReturn,
    });
  }, [currentAge, retirementAge, currentSavings, monthlyContribution, annualReturn]);

  const chartData = useMemo(() => {
    if (!result) return [];
    return result.dataPoints.map((dp) => ({
      year: dp.year,
      age: currentAge + dp.year,
      contributions: dp.contributions,
      interest: dp.interest,
      balance: dp.balance,
    }));
  }, [result, currentAge]);

  // On-track assessment
  const onTrackStatus = useMemo(() => {
    if (!result) return null;
    const targetByRetirement = (retirementAge - currentAge) * monthlyContribution * 12 * 25;
    const ratio = result.projectedBalance / Math.max(targetByRetirement, 1);

    if (result.monthlyIncome >= 3000 && result.retirementYears >= 25) {
      return { status: 'on-track', label: 'On Track', color: 'text-green-500' };
    } else if (result.monthlyIncome >= 2000 && result.retirementYears >= 15) {
      return { status: 'close', label: 'Getting Close', color: 'text-amber-500' };
    }
    return { status: 'behind', label: 'Needs Attention', color: 'text-red-500' };
  }, [result, retirementAge, currentAge, monthlyContribution]);

  const statusGradient = useMemo(() => {
    if (!onTrackStatus) return '';
    if (onTrackStatus.status === 'on-track') return 'linear-gradient(135deg, #10b981, #14b8a6)';
    if (onTrackStatus.status === 'close') return 'linear-gradient(135deg, #f59e0b, #eab308)';
    return 'linear-gradient(135deg, #ef4444, #f97316)';
  }, [onTrackStatus]);

  const statusBgGradient = useMemo(() => {
    if (!onTrackStatus) return '';
    if (onTrackStatus.status === 'on-track')
      return 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(20,184,166,0.14))';
    if (onTrackStatus.status === 'close')
      return 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(234,179,8,0.14))';
    return 'linear-gradient(135deg, rgba(239,68,68,0.08), rgba(249,115,22,0.14))';
  }, [onTrackStatus]);

  return (
    <div className="animate-fade-in">
      <Link
        href="/tools"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] mb-4 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Tools
      </Link>

      {/* Header with purple gradient theme */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
        >
          <Target className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold gradient-text">
            Retirement Planner
          </h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Project your retirement savings and future income
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inputs */}
        <div className="space-y-4">
          <Card gradient="linear-gradient(135deg, #6366f1, #8b5cf6)">
            <CardHeader>
              <h2 className="text-base font-semibold text-[var(--color-text)]">Your Details</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Slider
                  label="Current Age"
                  value={currentAge}
                  min={18}
                  max={70}
                  onChange={setCurrentAge}
                />
                <Slider
                  label="Retirement Age"
                  value={retirementAge}
                  min={Math.max(currentAge + 1, 50)}
                  max={80}
                  onChange={setRetirementAge}
                />
                <Input
                  label="Current Savings"
                  type="number"
                  prefix="$"
                  value={currentSavings}
                  onChange={(e) => setCurrentSavings(Number(e.target.value) || 0)}
                  min={0}
                />
                <Input
                  label="Monthly Contribution"
                  type="number"
                  prefix="$"
                  value={monthlyContribution}
                  onChange={(e) => setMonthlyContribution(Number(e.target.value) || 0)}
                  min={0}
                />
                <Slider
                  label="Expected Annual Return"
                  value={annualReturn}
                  min={1}
                  max={15}
                  step={0.5}
                  formatValue={(v) => `${v}%`}
                  onChange={setAnnualReturn}
                />
              </div>
            </CardContent>
          </Card>

          {/* On-track Indicator */}
          {onTrackStatus && result && (
            <Card gradient={statusGradient}>
              <CardContent>
                <div
                  className="flex items-center gap-3 rounded-xl p-3 -m-1"
                  style={{ background: statusBgGradient }}
                >
                  {onTrackStatus.status === 'on-track' ? (
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: 'linear-gradient(135deg, #10b981, #14b8a6)' }}
                    >
                      <CheckCircle size={20} className="text-white" />
                    </div>
                  ) : (
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background:
                          onTrackStatus.status === 'close'
                            ? 'linear-gradient(135deg, #f59e0b, #eab308)'
                            : 'linear-gradient(135deg, #ef4444, #f97316)',
                      }}
                    >
                      <AlertTriangle size={20} className="text-white" />
                    </div>
                  )}
                  <div>
                    <p
                      className="text-sm font-bold"
                      style={{
                        background: statusGradient,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {onTrackStatus.label}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {onTrackStatus.status === 'on-track'
                        ? 'Great job! Your retirement savings are in good shape.'
                        : onTrackStatus.status === 'close'
                          ? 'You are making progress, but consider increasing contributions.'
                          : 'Consider increasing your monthly contributions or adjusting your timeline.'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Results */}
        <div className="lg:col-span-2 space-y-4">
          {result && (
            <>
              {/* Summary Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Card className="overflow-hidden relative group hover:-translate-y-0.5 transition-all duration-200">
                  <div
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-xl"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
                  />
                  <div className="p-3 text-center">
                    <p className="text-xs text-[var(--color-text-muted)]">At Retirement</p>
                    <p
                      className="text-lg font-bold"
                      style={{
                        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {formatCurrency(result.projectedBalance)}
                    </p>
                  </div>
                </Card>
                <Card className="overflow-hidden relative group hover:-translate-y-0.5 transition-all duration-200">
                  <div
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-xl"
                    style={{ background: 'linear-gradient(135deg, #10b981, #14b8a6)' }}
                  />
                  <div className="p-3 text-center">
                    <p className="text-xs text-[var(--color-text-muted)]">Monthly Income</p>
                    <p
                      className="text-lg font-bold"
                      style={{
                        background: 'linear-gradient(135deg, #10b981, #14b8a6)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {formatCurrency(result.monthlyIncome)}
                    </p>
                    <p className="text-[10px] text-[var(--color-text-muted)]">4% rule</p>
                  </div>
                </Card>
                <Card className="overflow-hidden relative group hover:-translate-y-0.5 transition-all duration-200">
                  <div
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-xl"
                    style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)' }}
                  />
                  <div className="p-3 text-center">
                    <p className="text-xs text-[var(--color-text-muted)]">Income Years</p>
                    <p
                      className="text-lg font-bold"
                      style={{
                        background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {result.retirementYears}+
                    </p>
                  </div>
                </Card>
                <Card className="overflow-hidden relative group hover:-translate-y-0.5 transition-all duration-200">
                  <div
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-xl"
                    style={{ background: 'linear-gradient(135deg, #8b5cf6, #a855f7)' }}
                  />
                  <div className="p-3 text-center">
                    <p className="text-xs text-[var(--color-text-muted)]">Total Growth</p>
                    <p
                      className="text-lg font-bold"
                      style={{
                        background: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {formatCurrency(result.totalGrowth)}
                    </p>
                  </div>
                </Card>
              </div>

              {/* Chart */}
              <Card gradient="linear-gradient(135deg, #6366f1, #8b5cf6)">
                <CardHeader>
                  <h2 className="text-lg font-bold gradient-text">
                    Projected Growth
                  </h2>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="gradientInterest" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#93c5fd" stopOpacity={0.8} />
                            <stop offset="100%" stopColor="#93c5fd" stopOpacity={0.1} />
                          </linearGradient>
                          <linearGradient id="gradientContributions" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#6366f1" stopOpacity={0.9} />
                            <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.2} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis
                          dataKey="age"
                          tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                          label={{
                            value: 'Age',
                            position: 'insideBottom',
                            offset: -5,
                            fill: 'var(--color-text-secondary)',
                          }}
                        />
                        <YAxis
                          tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                          tickFormatter={(v) =>
                            v >= 1000000
                              ? `$${(v / 1000000).toFixed(1)}M`
                              : `$${(v / 1000).toFixed(0)}K`
                          }
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <ReferenceLine
                          x={retirementAge}
                          stroke="#8b5cf6"
                          strokeDasharray="5 5"
                          strokeWidth={2}
                          label={{
                            value: 'Retirement',
                            position: 'top',
                            fill: '#8b5cf6',
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="interest"
                          name="Investment Growth"
                          stackId="1"
                          stroke="#93c5fd"
                          fill="url(#gradientInterest)"
                          fillOpacity={1}
                        />
                        <Area
                          type="monotone"
                          dataKey="contributions"
                          name="Contributions"
                          stackId="1"
                          stroke="#6366f1"
                          fill="url(#gradientContributions)"
                          fillOpacity={1}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Breakdown */}
              <Card gradient="linear-gradient(135deg, #6366f1, #8b5cf6)">
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div
                      className="rounded-xl p-4"
                      style={{
                        background: 'linear-gradient(135deg, rgba(99,102,241,0.06), rgba(139,92,246,0.12))',
                      }}
                    >
                      <p className="text-xs text-[var(--color-text-muted)] mb-1">
                        Years until retirement
                      </p>
                      <p
                        className="text-2xl font-bold"
                        style={{
                          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        {retirementAge - currentAge}
                      </p>
                    </div>
                    <div
                      className="rounded-xl p-4"
                      style={{
                        background: 'linear-gradient(135deg, rgba(99,102,241,0.06), rgba(139,92,246,0.12))',
                      }}
                    >
                      <p className="text-xs text-[var(--color-text-muted)] mb-1">
                        Total contributions
                      </p>
                      <p
                        className="text-2xl font-bold"
                        style={{
                          background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        {formatCurrency(result.totalContributions)}
                      </p>
                    </div>
                    <div
                      className="rounded-xl p-4"
                      style={{
                        background: 'linear-gradient(135deg, rgba(16,185,129,0.06), rgba(20,184,166,0.12))',
                      }}
                    >
                      <p className="text-xs text-[var(--color-text-muted)] mb-1">
                        Annual income (est.)
                      </p>
                      <p
                        className="text-2xl font-bold"
                        style={{
                          background: 'linear-gradient(135deg, #10b981, #14b8a6)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        {formatCurrency(result.annualIncome)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {!result && (
            <Card gradient="linear-gradient(135deg, #6366f1, #8b5cf6)">
              <CardContent>
                <p className="text-center text-[var(--color-text-muted)] py-8">
                  Retirement age must be greater than your current age.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
