'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, TrendingDown, Plus, Trash2 } from 'lucide-react';
import {
  LineChart,
  Line,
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
import Badge from '@/components/ui/Badge';
import { calculateSnowball, calculateAvalanche } from '@/utils/calculations';
import { formatCurrency, formatMonths } from '@/utils/formatters';

const DEFAULT_DEBT = {
  name: '',
  balance: '',
  rate: '',
  minimumPayment: '',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl border border-[var(--color-border)] p-4 shadow-lg"
        style={{
          background: 'linear-gradient(135deg, rgba(15,15,20,0.95), rgba(30,30,40,0.95))',
          backdropFilter: 'blur(12px)',
        }}
      >
        <p className="text-sm font-bold text-white mb-2">Month {label}</p>
        {payload.map((entry, i) => (
          <p key={i} className="text-xs font-medium" style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function DebtPayoffPage() {
  const trackTool = useStore((s) => s.trackTool);

  useEffect(() => {
    trackTool('debt-payoff');
  }, [trackTool]);

  const [debts, setDebts] = useState([
    { name: 'Credit Card', balance: 5000, rate: 22, minimumPayment: 150 },
    { name: 'Car Loan', balance: 15000, rate: 6, minimumPayment: 350 },
    { name: 'Student Loan', balance: 25000, rate: 5, minimumPayment: 280 },
  ]);
  const [extraPayment, setExtraPayment] = useState(200);

  const addDebt = () => {
    setDebts((prev) => [...prev, { ...DEFAULT_DEBT }]);
  };

  const removeDebt = (index) => {
    setDebts((prev) => prev.filter((_, i) => i !== index));
  };

  const updateDebt = (index, field, value) => {
    setDebts((prev) =>
      prev.map((d, i) =>
        i === index
          ? { ...d, [field]: field === 'name' ? value : Number(value) || 0 }
          : d
      )
    );
  };

  const validDebts = debts.filter(
    (d) => d.name && d.balance > 0 && d.rate >= 0 && d.minimumPayment > 0
  );

  const snowball = useMemo(
    () => calculateSnowball(validDebts, extraPayment),
    [validDebts, extraPayment]
  );

  const avalanche = useMemo(
    () => calculateAvalanche(validDebts, extraPayment),
    [validDebts, extraPayment]
  );

  // Merge timeline data for chart - sample every month but limit density
  const chartData = useMemo(() => {
    const maxMonths = Math.max(snowball.months, avalanche.months);
    if (maxMonths === 0) return [];

    const step = maxMonths > 60 ? Math.ceil(maxMonths / 60) : 1;
    const data = [];

    for (let m = 0; m <= maxMonths; m += step) {
      const sPoint = snowball.timeline.find((t) => t.month === m) ||
        snowball.timeline.find((t) => t.month >= m);
      const aPoint = avalanche.timeline.find((t) => t.month === m) ||
        avalanche.timeline.find((t) => t.month >= m);

      data.push({
        month: m,
        snowball: sPoint ? sPoint.totalBalance : 0,
        avalanche: aPoint ? aPoint.totalBalance : 0,
      });
    }

    return data;
  }, [snowball, avalanche]);

  const savedInterest = snowball.totalInterest - avalanche.totalInterest;
  const betterMethod = savedInterest > 0 ? 'avalanche' : savedInterest < 0 ? 'snowball' : 'either';

  return (
    <div className="animate-fade-in">
      {/* Back link */}
      <Link
        href="/tools"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Tools
      </Link>

      {/* Header with red gradient */}
      <div
        className="rounded-xl p-6 mb-8"
        style={{
          background: 'linear-gradient(135deg, #ef4444, #dc2626, #b91c1c)',
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="rounded-xl p-3"
            style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
          >
            <TrendingDown size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Debt Payoff Calculator
            </h1>
            <p className="text-sm font-medium text-red-100 mt-1">
              Compare Snowball vs Avalanche strategies
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Debt Inputs */}
        <div className="space-y-4">
          <Card gradient="linear-gradient(135deg, #ef4444, #f97316)">
            <CardContent>
              <h2 className="text-lg font-bold text-[var(--color-text)] mb-4">Your Debts</h2>
              <div className="space-y-4">
                {debts.map((debt, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-[var(--color-border)] p-4 space-y-2 animate-fade-in"
                    style={{
                      background: 'linear-gradient(145deg, var(--color-bg), var(--color-surface))',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{
                          background: 'linear-gradient(135deg, #ef4444, #f97316)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        Debt {index + 1}
                      </span>
                      {debts.length > 1 && (
                        <button
                          onClick={() => removeDebt(index)}
                          className="text-[var(--color-text-muted)] hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-500/10"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                    <Input
                      placeholder="Debt name"
                      value={debt.name}
                      onChange={(e) => updateDebt(index, 'name', e.target.value)}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        placeholder="Balance"
                        type="number"
                        prefix="$"
                        value={debt.balance || ''}
                        onChange={(e) => updateDebt(index, 'balance', e.target.value)}
                        min={0}
                      />
                      <Input
                        placeholder="Rate"
                        type="number"
                        suffix="%"
                        value={debt.rate || ''}
                        onChange={(e) => updateDebt(index, 'rate', e.target.value)}
                        min={0}
                        max={50}
                        step={0.1}
                      />
                    </div>
                    <Input
                      placeholder="Min. payment"
                      type="number"
                      prefix="$"
                      value={debt.minimumPayment || ''}
                      onChange={(e) => updateDebt(index, 'minimumPayment', e.target.value)}
                      min={0}
                    />
                  </div>
                ))}

                <Button variant="outline" onClick={addDebt} className="w-full" size="sm">
                  <Plus size={14} />
                  Add Debt
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card gradient="linear-gradient(135deg, #f97316, #eab308)">
            <CardContent>
              <h2 className="text-lg font-bold text-[var(--color-text)] mb-3">
                Extra Monthly Payment
              </h2>
              <Input
                label="Amount above minimums"
                type="number"
                prefix="$"
                value={extraPayment}
                onChange={(e) => setExtraPayment(Number(e.target.value) || 0)}
                min={0}
              />
            </CardContent>
          </Card>
        </div>

        {/* Results */}
        <div className="lg:col-span-2 space-y-4">
          {/* Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Snowball Card */}
            <div
              className="rounded-xl overflow-hidden animate-fade-in"
              style={{
                background: betterMethod === 'snowball'
                  ? 'linear-gradient(135deg, #ef4444, #f97316)'
                  : undefined,
                padding: betterMethod === 'snowball' ? '2px' : '0',
              }}
            >
              <Card
                className={`h-full ${betterMethod === 'snowball' ? 'border-0' : ''}`}
                gradient={betterMethod !== 'snowball' ? 'linear-gradient(135deg, #ef4444, #f97316)' : undefined}
              >
                <CardContent>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-[var(--color-text)]">
                      Snowball Method
                    </h3>
                    <Badge color="red" variant="gradient">Smallest First</Badge>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] mb-4">
                    Pay off smallest balances first for quick wins
                  </p>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        Time to payoff
                      </span>
                      <span
                        className="text-base font-extrabold"
                        style={{
                          background: 'linear-gradient(135deg, #ef4444, #f97316)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        {formatMonths(snowball.months)}
                      </span>
                    </div>
                    <div
                      className="h-px w-full"
                      style={{ background: 'linear-gradient(90deg, transparent, var(--color-border), transparent)' }}
                    />
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        Total interest
                      </span>
                      <span className="text-base font-extrabold text-red-500">
                        {formatCurrency(snowball.totalInterest)}
                      </span>
                    </div>
                  </div>
                  {betterMethod === 'snowball' && (
                    <div
                      className="mt-4 rounded-lg px-3 py-2 text-center"
                      style={{
                        background: 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(249,115,22,0.15))',
                      }}
                    >
                      <span className="text-xs font-bold text-red-500 uppercase tracking-wider">
                        Winner
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Avalanche Card */}
            <div
              className="rounded-xl overflow-hidden animate-fade-in"
              style={{
                background: betterMethod === 'avalanche'
                  ? 'linear-gradient(135deg, #3b82f6, #6366f1)'
                  : undefined,
                padding: betterMethod === 'avalanche' ? '2px' : '0',
              }}
            >
              <Card
                className={`h-full ${betterMethod === 'avalanche' ? 'border-0' : ''}`}
                gradient={betterMethod !== 'avalanche' ? 'linear-gradient(135deg, #3b82f6, #6366f1)' : undefined}
              >
                <CardContent>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-[var(--color-text)]">
                      Avalanche Method
                    </h3>
                    <Badge color="blue" variant="gradient">Highest Rate First</Badge>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] mb-4">
                    Pay off highest interest rates first to save money
                  </p>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        Time to payoff
                      </span>
                      <span
                        className="text-base font-extrabold"
                        style={{
                          background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        {formatMonths(avalanche.months)}
                      </span>
                    </div>
                    <div
                      className="h-px w-full"
                      style={{ background: 'linear-gradient(90deg, transparent, var(--color-border), transparent)' }}
                    />
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        Total interest
                      </span>
                      <span className="text-base font-extrabold text-red-500">
                        {formatCurrency(avalanche.totalInterest)}
                      </span>
                    </div>
                  </div>
                  {betterMethod === 'avalanche' && (
                    <div
                      className="mt-4 rounded-lg px-3 py-2 text-center"
                      style={{
                        background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(99,102,241,0.15))',
                      }}
                    >
                      <span className="text-xs font-bold text-blue-500 uppercase tracking-wider">
                        Winner
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Savings callout */}
          {validDebts.length > 0 && Math.abs(savedInterest) > 0 && (
            <div
              className="rounded-xl p-5 animate-fade-in"
              style={{
                background: betterMethod === 'avalanche'
                  ? 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(99,102,241,0.1))'
                  : 'linear-gradient(135deg, rgba(239,68,68,0.1), rgba(249,115,22,0.1))',
                border: '1px solid',
                borderColor: betterMethod === 'avalanche'
                  ? 'rgba(59,130,246,0.3)'
                  : 'rgba(239,68,68,0.3)',
              }}
            >
              <p className="text-sm text-[var(--color-text)]">
                The{' '}
                <strong
                  style={{
                    background: betterMethod === 'avalanche'
                      ? 'linear-gradient(135deg, #3b82f6, #6366f1)'
                      : 'linear-gradient(135deg, #ef4444, #f97316)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {betterMethod}
                </strong>{' '}
                method saves you{' '}
                <strong
                  className="text-base"
                  style={{
                    background: 'linear-gradient(135deg, #10b981, #14b8a6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {formatCurrency(Math.abs(savedInterest))}
                </strong>{' '}
                in interest compared to the{' '}
                {betterMethod === 'avalanche' ? 'snowball' : 'avalanche'} method.
              </p>
            </div>
          )}

          {/* Chart */}
          {chartData.length > 0 && (
            <Card gradient="linear-gradient(135deg, #ef4444, #3b82f6)">
              <CardContent>
                <h2
                  className="text-xl font-extrabold mb-4"
                  style={{
                    background: 'linear-gradient(135deg, #ef4444, #3b82f6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Balance Over Time
                </h2>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis
                        dataKey="month"
                        tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                        label={{
                          value: 'Months',
                          position: 'insideBottom',
                          offset: -5,
                          fill: 'var(--color-text-secondary)',
                        }}
                      />
                      <YAxis
                        tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                        tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="snowball"
                        name="Snowball"
                        stroke="#ef4444"
                        strokeWidth={3}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="avalanche"
                        name="Avalanche"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Payoff Order Tables */}
          {validDebts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card gradient="linear-gradient(135deg, #ef4444, #f97316)">
                <CardContent>
                  <h3
                    className="text-sm font-bold mb-3 uppercase tracking-wider"
                    style={{
                      background: 'linear-gradient(135deg, #ef4444, #f97316)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Snowball Payoff Order
                  </h3>
                  <div className="space-y-2">
                    {snowball.payoffOrder.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between py-2 border-b border-[var(--color-border)] last:border-0 animate-fade-in"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="text-xs font-bold text-white w-6 h-6 rounded-full flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, #ef4444, #f97316)' }}
                          >
                            {i + 1}
                          </span>
                          <span className="text-sm font-medium text-[var(--color-text)]">
                            {item.name}
                          </span>
                        </div>
                        <Badge color="red" variant="gradient">Month {item.month}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card gradient="linear-gradient(135deg, #3b82f6, #6366f1)">
                <CardContent>
                  <h3
                    className="text-sm font-bold mb-3 uppercase tracking-wider"
                    style={{
                      background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Avalanche Payoff Order
                  </h3>
                  <div className="space-y-2">
                    {avalanche.payoffOrder.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between py-2 border-b border-[var(--color-border)] last:border-0 animate-fade-in"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="text-xs font-bold text-white w-6 h-6 rounded-full flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)' }}
                          >
                            {i + 1}
                          </span>
                          <span className="text-sm font-medium text-[var(--color-text)]">
                            {item.name}
                          </span>
                        </div>
                        <Badge color="blue" variant="gradient">Month {item.month}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
