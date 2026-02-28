'use client';

import { GOAL_OPTIONS } from '@/utils/validators';
import Select from '@/components/ui/Select';

const RISK_OPTIONS = [
  { value: 'conservative', label: 'Conservative - Preserve what I have' },
  { value: 'moderate', label: 'Moderate - Balanced growth and safety' },
  { value: 'aggressive', label: 'Aggressive - Maximum growth potential' },
];

const CATEGORY_GRADIENTS = {
  short: 'linear-gradient(135deg, #10b981, #14b8a6)',
  medium: 'linear-gradient(135deg, #3b82f6, #6366f1)',
  long: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
};

export default function StepGoals({ data, onChange, errors }) {
  const goals = data.goals || [];

  const toggleGoal = (goalId) => {
    const updated = goals.includes(goalId)
      ? goals.filter((g) => g !== goalId)
      : [...goals, goalId];
    onChange({ ...data, goals: updated });
  };

  const update = (field, value) => onChange({ ...data, [field]: value });

  const shortGoals = GOAL_OPTIONS.filter((g) => g.category === 'short');
  const medGoals = GOAL_OPTIONS.filter((g) => g.category === 'medium');
  const longGoals = GOAL_OPTIONS.filter((g) => g.category === 'long');

  const renderGoalGroup = (title, goalList, category) => (
    <div>
      <h3 className="text-sm font-bold text-[var(--color-text)] mb-2">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {goalList.map((g) => {
          const selected = goals.includes(g.id);
          return (
            <button
              key={g.id}
              onClick={() => toggleGoal(g.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-all duration-200
                ${selected
                  ? 'text-white border-transparent shadow-md scale-[1.02]'
                  : 'border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:bg-[var(--color-bg-tertiary)]'
                }`}
              style={selected ? { background: CATEGORY_GRADIENTS[category] } : undefined}
            >
              {g.label}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-5 animate-fade-in">
      <h2 className="text-xl font-bold text-[var(--color-text)]">Your Goals</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        Select all goals that apply. These help prioritize your plan.
      </p>
      {errors?.goals && <p className="text-sm text-[var(--color-danger)] font-medium">{errors.goals}</p>}

      {renderGoalGroup('Short-Term (0-1 year)', shortGoals, 'short')}
      {renderGoalGroup('Medium-Term (1-5 years)', medGoals, 'medium')}
      {renderGoalGroup('Long-Term (5+ years)', longGoals, 'long')}

      <Select
        label="Investment Risk Tolerance"
        options={RISK_OPTIONS}
        value={data.riskTolerance || ''}
        onChange={(e) => update('riskTolerance', e.target.value)}
      />
    </div>
  );
}
