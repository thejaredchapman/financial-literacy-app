'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, Goal, Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import useStore from '@/store/useStore';
import Card, { CardContent } from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import { calculateSavingsGoal } from '@/utils/calculations';
import { formatCurrency, formatMonths } from '@/utils/formatters';

const GOAL_COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#a855f7', '#6366f1'];

const GOAL_GRADIENTS = [
  ['#10b981', '#14b8a6'],
  ['#3b82f6', '#6366f1'],
  ['#f59e0b', '#f97316'],
  ['#ef4444', '#ec4899'],
  ['#a855f7', '#8b5cf6'],
  ['#6366f1', '#3b82f6'],
];

function ProgressRing({ percent, size = 90, strokeWidth = 7, colorA, colorB, index }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(percent, 100) / 100) * circumference;
  const gradientId = `ring-gradient-${index}`;

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colorA} />
          <stop offset="100%" stopColor={colorB} />
        </linearGradient>
      </defs>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.07)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
      />
    </svg>
  );
}

export default function SavingsGoalsPage() {
  const trackTool = useStore((s) => s.trackTool);
  const savingsGoals = useStore((s) => s.savingsGoals);
  const addSavingsGoal = useStore((s) => s.addSavingsGoal);
  const updateSavingsGoal = useStore((s) => s.updateSavingsGoal);
  const deleteSavingsGoal = useStore((s) => s.deleteSavingsGoal);

  useEffect(() => {
    trackTool('savings-goals');
  }, [trackTool]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    target: '',
    current: '',
    monthlyContribution: '',
  });

  const resetForm = () => {
    setFormData({ name: '', target: '', current: '', monthlyContribution: '' });
    setShowForm(false);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.target || !formData.monthlyContribution) return;

    const goalData = {
      name: formData.name,
      target: Number(formData.target),
      current: Number(formData.current) || 0,
      monthlyContribution: Number(formData.monthlyContribution),
    };

    if (editingId) {
      updateSavingsGoal(editingId, goalData);
    } else {
      addSavingsGoal(goalData);
    }
    resetForm();
  };

  const startEdit = (goal) => {
    setEditingId(goal.id);
    setFormData({
      name: goal.name,
      target: goal.target,
      current: goal.current,
      monthlyContribution: goal.monthlyContribution,
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    deleteSavingsGoal(id);
    if (editingId === id) resetForm();
  };

  const goalProjections = useMemo(() => {
    return savingsGoals.map((goal) => {
      const projection = calculateSavingsGoal({
        targetAmount: goal.target,
        currentAmount: goal.current,
        monthlyContribution: goal.monthlyContribution,
      });
      return { ...goal, projection };
    });
  }, [savingsGoals]);

  return (
    <div className="animate-fade-in">
      {/* Back Link */}
      <Link
        href="/tools"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] mb-4 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Tools
      </Link>

      {/* Header with cyan gradient */}
      <div
        className="rounded-xl p-6 mb-8"
        style={{
          background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
          boxShadow: '0 8px 32px rgba(6, 182, 212, 0.25)',
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center"
              style={{
                background: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <Goal size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Savings Goals</h1>
              <p className="text-sm text-cyan-100" style={{ opacity: 0.9 }}>
                Set targets and track your progress
              </p>
            </div>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              style={{
                background: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(8px)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            >
              <Plus size={16} />
              Add Goal
            </button>
          )}
        </div>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <Card
          gradient="linear-gradient(135deg, #06b6d4, #0ea5e9)"
          className="mb-8 animate-fade-in"
        >
          <CardContent>
            <div className="flex items-center justify-between mb-4 pt-2">
              <h2 className="text-lg font-bold gradient-text">
                {editingId ? 'Edit Goal' : 'New Savings Goal'}
              </h2>
              <button
                onClick={resetForm}
                className="p-2 rounded-xl text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg-tertiary)] transition-all duration-200"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Goal Name"
                  placeholder="e.g., Emergency Fund"
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  className="sm:col-span-2"
                />
                <Input
                  label="Target Amount"
                  type="number"
                  prefix="$"
                  placeholder="10000"
                  value={formData.target}
                  onChange={(e) => setFormData((p) => ({ ...p, target: e.target.value }))}
                  min={1}
                />
                <Input
                  label="Current Amount"
                  type="number"
                  prefix="$"
                  placeholder="0"
                  value={formData.current}
                  onChange={(e) => setFormData((p) => ({ ...p, current: e.target.value }))}
                  min={0}
                />
                <Input
                  label="Monthly Contribution"
                  type="number"
                  prefix="$"
                  placeholder="500"
                  value={formData.monthlyContribution}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, monthlyContribution: e.target.value }))
                  }
                  min={1}
                  className="sm:col-span-2"
                />
              </div>
              <div className="flex gap-2 mt-5">
                <Button type="submit">
                  <Check size={16} />
                  {editingId ? 'Update Goal' : 'Add Goal'}
                </Button>
                <Button type="button" variant="ghost" onClick={resetForm}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {goalProjections.length === 0 && !showForm && (
        <Card className="animate-fade-in">
          <CardContent>
            <div className="text-center py-16">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5"
                style={{
                  background: 'linear-gradient(135deg, rgba(6,182,212,0.1), rgba(14,165,233,0.1))',
                }}
              >
                <Goal size={40} style={{ color: '#06b6d4' }} />
              </div>
              <p className="text-lg font-semibold text-[var(--color-text)] mb-1">
                No savings goals yet
              </p>
              <p className="text-sm text-[var(--color-text-muted)]">
                Click &quot;Add Goal&quot; to start tracking your savings targets.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goalProjections.map((goal, index) => {
          const percent = goal.target > 0 ? (goal.current / goal.target) * 100 : 0;
          const isComplete = goal.current >= goal.target;
          const color = GOAL_COLORS[index % GOAL_COLORS.length];
          const [colorA, colorB] = GOAL_GRADIENTS[index % GOAL_GRADIENTS.length];
          const projectedDate = goal.projection.projectedDate;
          const gradientStr = `linear-gradient(135deg, ${colorA}, ${colorB})`;

          return (
            <Card
              key={goal.id}
              gradient={gradientStr}
              className="animate-fade-in overflow-hidden"
            >
              <CardContent>
                <div className="flex items-start gap-4 mb-4 pt-1">
                  {/* SVG Progress Ring */}
                  <div className="relative flex-shrink-0">
                    <ProgressRing
                      percent={percent}
                      size={90}
                      strokeWidth={7}
                      colorA={colorA}
                      colorB={colorB}
                      index={index}
                    />
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ width: 90, height: 90 }}
                    >
                      <span
                        className="text-sm font-bold"
                        style={{
                          background: gradientStr,
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        {Math.round(percent)}%
                      </span>
                    </div>
                  </div>

                  {/* Goal Info & Actions */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-base font-bold text-[var(--color-text)] truncate">
                          {goal.name}
                        </h3>
                        <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">
                          {formatCurrency(goal.current)}{' '}
                          <span className="text-[var(--color-text-muted)]">of</span>{' '}
                          {formatCurrency(goal.target)}
                        </p>
                      </div>
                      <div className="flex items-center gap-0.5 ml-2">
                        <button
                          onClick={() => startEdit(goal)}
                          className="p-2 rounded-xl text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-bg-tertiary)] transition-all duration-200"
                          title="Edit goal"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(goal.id)}
                          className="p-2 rounded-xl text-[var(--color-text-muted)] hover:text-[var(--color-danger)] hover:bg-[var(--color-bg-tertiary)] transition-all duration-200"
                          title="Delete goal"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <ProgressBar
                  value={goal.current}
                  max={goal.target}
                  gradient={gradientStr}
                  size="md"
                  className="mb-3"
                />

                <div className="flex items-center justify-between text-xs mb-4">
                  <span
                    className="font-semibold"
                    style={{
                      background: gradientStr,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {Math.round(percent)}% complete
                  </span>
                  <span className="text-[var(--color-text-muted)] font-medium">
                    {formatCurrency(goal.target - goal.current)} remaining
                  </span>
                </div>

                {/* Stats Grid */}
                <div
                  className="rounded-xl p-4"
                  style={{
                    background: `linear-gradient(135deg, ${colorA}08, ${colorB}08)`,
                    border: `1px solid ${colorA}20`,
                  }}
                >
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-[var(--color-text-muted)] mb-0.5">Monthly</p>
                      <p className="text-sm font-bold text-[var(--color-text)]">
                        {formatCurrency(goal.monthlyContribution)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--color-text-muted)] mb-0.5">
                        {isComplete ? 'Status' : 'Est. Completion'}
                      </p>
                      {isComplete ? (
                        <p
                          className="text-sm font-bold"
                          style={{
                            background: 'linear-gradient(135deg, #10b981, #14b8a6)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                          }}
                        >
                          Complete!
                        </p>
                      ) : goal.projection.months === Infinity ? (
                        <p
                          className="text-sm font-bold"
                          style={{
                            background: 'linear-gradient(135deg, #ef4444, #f97316)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                          }}
                        >
                          No contributions
                        </p>
                      ) : (
                        <p className="text-sm font-bold text-[var(--color-text)]">
                          {projectedDate
                            ? projectedDate.toLocaleDateString('en-US', {
                                month: 'short',
                                year: 'numeric',
                              })
                            : 'N/A'}
                        </p>
                      )}
                    </div>
                    {!isComplete && goal.projection.months !== Infinity && (
                      <>
                        <div>
                          <p className="text-xs text-[var(--color-text-muted)] mb-0.5">Time Left</p>
                          <p className="text-sm font-bold text-[var(--color-text)]">
                            {formatMonths(goal.projection.months)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-[var(--color-text-muted)] mb-0.5">
                            Interest Earned
                          </p>
                          <p
                            className="text-sm font-bold"
                            style={{
                              background: 'linear-gradient(135deg, #10b981, #14b8a6)',
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                            }}
                          >
                            {formatCurrency(goal.projection.interestEarned)}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tip */}
      {savingsGoals.length > 0 && (
        <div
          className="mt-8 p-5 rounded-xl"
          style={{
            background: 'linear-gradient(135deg, rgba(6,182,212,0.06), rgba(14,165,233,0.06))',
            border: '1px solid rgba(6,182,212,0.15)',
          }}
        >
          <p className="text-sm text-[var(--color-text-secondary)]">
            <strong
              style={{
                background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Tip:
            </strong>{' '}
            Projected completion dates assume a 2% annual return on your savings. Actual results may
            vary based on where you keep your money.
          </p>
        </div>
      )}
    </div>
  );
}
