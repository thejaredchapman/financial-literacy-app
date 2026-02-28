'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, BarChart3, Save, TrendingUp, TrendingDown } from 'lucide-react';
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
} from 'recharts';
import useStore from '@/store/useStore';
import Card, { CardHeader, CardContent } from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { calculateNetWorth } from '@/utils/calculations';
import { formatCurrency } from '@/utils/formatters';

const ASSET_FIELDS = [
  { key: 'cashSavings', label: 'Cash & Savings' },
  { key: 'investments', label: 'Investments' },
  { key: 'retirementAccounts', label: 'Retirement Accounts' },
  { key: 'property', label: 'Property' },
  { key: 'vehicles', label: 'Vehicles' },
  { key: 'otherAssets', label: 'Other Assets' },
];

const LIABILITY_FIELDS = [
  { key: 'mortgage', label: 'Mortgage' },
  { key: 'carLoans', label: 'Car Loans' },
  { key: 'studentLoans', label: 'Student Loans' },
  { key: 'creditCardDebt', label: 'Credit Card Debt' },
  { key: 'otherDebt', label: 'Other Debt' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl border border-[var(--color-border)] p-3 shadow-lg"
        style={{
          background: 'linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.95))',
          backdropFilter: 'blur(12px)',
        }}
      >
        <p className="text-sm font-bold text-white mb-1">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} className="text-xs" style={{ color: 'rgba(255,255,255,0.8)' }}>
            <span style={{ color: entry.color, fontWeight: 600 }}>{entry.name}:</span>{' '}
            {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function NetWorthPage() {
  const trackTool = useStore((s) => s.trackTool);
  const addNetWorthEntry = useStore((s) => s.addNetWorthEntry);
  const netWorthHistory = useStore((s) => s.netWorthHistory);

  useEffect(() => {
    trackTool('net-worth');
  }, [trackTool]);

  const [assets, setAssets] = useState({
    cashSavings: 0,
    investments: 0,
    retirementAccounts: 0,
    property: 0,
    vehicles: 0,
    otherAssets: 0,
  });

  const [liabilities, setLiabilities] = useState({
    mortgage: 0,
    carLoans: 0,
    studentLoans: 0,
    creditCardDebt: 0,
    otherDebt: 0,
  });

  const [saved, setSaved] = useState(false);

  const updateAsset = (key, value) => {
    setAssets((prev) => ({ ...prev, [key]: Number(value) || 0 }));
  };

  const updateLiability = (key, value) => {
    setLiabilities((prev) => ({ ...prev, [key]: Number(value) || 0 }));
  };

  const result = useMemo(() => calculateNetWorth(assets, liabilities), [assets, liabilities]);

  const barData = [
    { name: 'Assets', value: result.totalAssets },
    { name: 'Liabilities', value: result.totalLiabilities },
  ];

  const assetBreakdownData = ASSET_FIELDS
    .filter((f) => assets[f.key] > 0)
    .map((f) => ({ name: f.label, value: assets[f.key] }));

  const liabilityBreakdownData = LIABILITY_FIELDS
    .filter((f) => liabilities[f.key] > 0)
    .map((f) => ({ name: f.label, value: liabilities[f.key] }));

  const handleSave = () => {
    addNetWorthEntry({
      assets: result.totalAssets,
      liabilities: result.totalLiabilities,
      netWorth: result.netWorth,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const historyChartData = useMemo(() => {
    return netWorthHistory.map((entry, i) => ({
      date: new Date(entry.date).toLocaleDateString('en-US', {
        month: 'short',
        year: '2-digit',
      }),
      netWorth: entry.netWorth,
      assets: entry.assets,
      liabilities: entry.liabilities,
    }));
  }, [netWorthHistory]);

  return (
    <div className="animate-fade-in">
      <Link
        href="/tools"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-purple-400 mb-6 transition-colors font-medium"
      >
        <ArrowLeft size={16} />
        Back to Tools
      </Link>

      {/* Header with purple gradient */}
      <div
        className="rounded-xl p-6 mb-8"
        style={{
          background: 'linear-gradient(135deg, #7c3aed, #a855f7, #c084fc)',
          boxShadow: '0 8px 32px rgba(168,85,247,0.3)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="rounded-xl p-2.5"
            style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
          >
            <BarChart3 size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Net Worth Tracker
            </h1>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Calculate and track your total net worth over time
            </p>
          </div>
        </div>
      </div>

      {/* Net Worth Display */}
      <Card
        className="mb-8 overflow-hidden"
        gradient={result.netWorth >= 0
          ? 'linear-gradient(90deg, #10b981, #34d399, #6ee7b7)'
          : 'linear-gradient(90deg, #ef4444, #f87171, #fca5a5)'}
      >
        <CardContent>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-2">
            <div className="text-center md:text-left">
              <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">
                Your Net Worth
              </p>
              <p
                className="text-5xl font-extrabold tracking-tight gradient-text"
                style={
                  result.netWorth >= 0
                    ? { background: 'linear-gradient(135deg, #10b981, #34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }
                    : { background: 'linear-gradient(135deg, #ef4444, #f87171)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }
                }
              >
                {formatCurrency(result.netWorth)}
              </p>
            </div>
            <div className="flex items-center gap-8">
              <div className="text-center">
                <div
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-2"
                  style={{ background: 'rgba(16,185,129,0.15)' }}
                >
                  <TrendingUp size={14} style={{ color: '#10b981' }} />
                  <span className="text-xs font-bold" style={{ color: '#10b981' }}>Assets</span>
                </div>
                <p className="text-xl font-bold text-[var(--color-text)]">
                  {formatCurrency(result.totalAssets)}
                </p>
              </div>
              <div className="text-center">
                <div
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-2"
                  style={{ background: 'rgba(239,68,68,0.15)' }}
                >
                  <TrendingDown size={14} style={{ color: '#ef4444' }} />
                  <span className="text-xs font-bold" style={{ color: '#ef4444' }}>Liabilities</span>
                </div>
                <p className="text-xl font-bold text-[var(--color-text)]">
                  {formatCurrency(result.totalLiabilities)}
                </p>
              </div>
            </div>
            <Button
              onClick={handleSave}
              variant={saved ? 'success' : 'primary'}
              style={
                !saved
                  ? {
                      background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                      border: 'none',
                      boxShadow: '0 4px 16px rgba(168,85,247,0.4)',
                      fontWeight: 700,
                    }
                  : {
                      background: 'linear-gradient(135deg, #10b981, #34d399)',
                      border: 'none',
                      boxShadow: '0 4px 16px rgba(16,185,129,0.4)',
                      fontWeight: 700,
                    }
              }
            >
              <Save size={16} />
              {saved ? 'Saved!' : 'Save Snapshot'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Asset Inputs */}
        <Card gradient="linear-gradient(90deg, #10b981, #34d399, #6ee7b7)">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div
                className="rounded-lg p-1.5"
                style={{ background: 'rgba(16,185,129,0.15)' }}
              >
                <TrendingUp size={18} style={{ color: '#10b981' }} />
              </div>
              <h2 className="text-lg font-bold text-[var(--color-text)]">Assets</h2>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {ASSET_FIELDS.map((field) => (
                <Input
                  key={field.key}
                  label={field.label}
                  type="number"
                  prefix="$"
                  value={assets[field.key] || ''}
                  onChange={(e) => updateAsset(field.key, e.target.value)}
                  min={0}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Liability Inputs */}
        <Card gradient="linear-gradient(90deg, #ef4444, #f87171, #fca5a5)">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div
                className="rounded-lg p-1.5"
                style={{ background: 'rgba(239,68,68,0.15)' }}
              >
                <TrendingDown size={18} style={{ color: '#ef4444' }} />
              </div>
              <h2 className="text-lg font-bold text-[var(--color-text)]">Liabilities</h2>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {LIABILITY_FIELDS.map((field) => (
                <Input
                  key={field.key}
                  label={field.label}
                  type="number"
                  prefix="$"
                  value={liabilities[field.key] || ''}
                  onChange={(e) => updateLiability(field.key, e.target.value)}
                  min={0}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bar Chart */}
      <div className="mt-8">
        <Card gradient="linear-gradient(90deg, #7c3aed, #a855f7, #c084fc)">
          <CardHeader>
            <h2 className="text-lg font-bold gradient-text">
              Assets vs Liabilities
            </h2>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical" barSize={40}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis
                    type="number"
                    tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                    tickFormatter={(v) =>
                      v >= 1000000
                        ? `$${(v / 1000000).toFixed(1)}M`
                        : `$${(v / 1000).toFixed(0)}K`
                    }
                  />
                  <YAxis
                    dataKey="name"
                    type="category"
                    tick={{ fill: 'var(--color-text-muted)', fontSize: 12, fontWeight: 600 }}
                    width={80}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                    {barData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={index === 0 ? 'url(#greenGradient)' : 'url(#redGradient)'}
                      />
                    ))}
                  </Bar>
                  <defs>
                    <linearGradient id="greenGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                    <linearGradient id="redGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#ef4444" />
                      <stop offset="100%" stopColor="#f87171" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Breakdown Charts */}
      {(assetBreakdownData.length > 0 || liabilityBreakdownData.length > 0) && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {assetBreakdownData.length > 0 && (
            <Card gradient="linear-gradient(90deg, #10b981, #34d399)">
              <CardHeader>
                <h3 className="text-sm font-bold" style={{ color: '#10b981' }}>
                  Asset Breakdown
                </h3>
              </CardHeader>
              <CardContent>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={assetBreakdownData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }}
                        angle={-20}
                        textAnchor="end"
                        height={50}
                      />
                      <YAxis
                        tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }}
                        tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="value" name="Amount" radius={[6, 6, 0, 0]}>
                        {assetBreakdownData.map((entry, index) => (
                          <Cell
                            key={`asset-cell-${index}`}
                            fill={`hsl(${152 + index * 12}, 76%, ${45 + index * 5}%)`}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          )}

          {liabilityBreakdownData.length > 0 && (
            <Card gradient="linear-gradient(90deg, #ef4444, #f87171)">
              <CardHeader>
                <h3 className="text-sm font-bold" style={{ color: '#ef4444' }}>
                  Liability Breakdown
                </h3>
              </CardHeader>
              <CardContent>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={liabilityBreakdownData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }}
                        angle={-20}
                        textAnchor="end"
                        height={50}
                      />
                      <YAxis
                        tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }}
                        tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="value" name="Amount" radius={[6, 6, 0, 0]}>
                        {liabilityBreakdownData.map((entry, index) => (
                          <Cell
                            key={`liability-cell-${index}`}
                            fill={`hsl(${0 + index * 8}, 85%, ${55 + index * 5}%)`}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* History Chart */}
      {netWorthHistory.length > 1 && (
        <div className="mt-8">
          <Card gradient="linear-gradient(90deg, #7c3aed, #a855f7, #c084fc)">
            <CardHeader>
              <h2 className="text-lg font-bold gradient-text">
                Net Worth History
              </h2>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={historyChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis
                      dataKey="date"
                      tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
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
                    <defs>
                      <linearGradient id="purpleLineGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#7c3aed" />
                        <stop offset="100%" stopColor="#c084fc" />
                      </linearGradient>
                    </defs>
                    <Line
                      type="monotone"
                      dataKey="netWorth"
                      name="Net Worth"
                      stroke="url(#purpleLineGradient)"
                      strokeWidth={3}
                      dot={{ fill: '#a855f7', r: 5, strokeWidth: 2, stroke: '#7c3aed' }}
                      activeDot={{ r: 7, fill: '#c084fc', stroke: '#7c3aed', strokeWidth: 2 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="assets"
                      name="Assets"
                      stroke="#10b981"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="liabilities"
                      name="Liabilities"
                      stroke="#ef4444"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {netWorthHistory.length === 1 && (
        <div
          className="mt-8 p-5 rounded-xl border border-purple-500/30"
          style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(168,85,247,0.12))',
            boxShadow: '0 4px 16px rgba(168,85,247,0.1)',
          }}
        >
          <p className="text-sm text-[var(--color-text-secondary)]">
            <strong className="gradient-text">Tip:</strong> Save another snapshot later
            to start tracking your net worth over time. The history chart appears after two or
            more entries.
          </p>
        </div>
      )}
    </div>
  );
}
