'use client';

import { formatCurrency } from '@/utils/formatters';
import { GOAL_OPTIONS, US_STATES } from '@/utils/validators';

const SECTION_GRADIENTS = {
  Demographics: 'linear-gradient(135deg, #3b82f6, #6366f1)',
  'Financial Situation': 'linear-gradient(135deg, #10b981, #14b8a6)',
  Debts: 'linear-gradient(135deg, #ef4444, #f97316)',
  Goals: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
};

export default function StepReview({ data }) {
  const stateName = US_STATES.find((s) => s.value === data.state)?.label || data.state;
  const goalLabels = (data.goals || []).map(
    (gId) => GOAL_OPTIONS.find((g) => g.id === gId)?.label || gId
  );
  const debts = data.debts || [];
  const totalDebt = debts.reduce((s, d) => s + (Number(d.balance) || 0), 0);

  return (
    <div className="space-y-5 animate-fade-in">
      <h2 className="text-xl font-bold text-[var(--color-text)]">Review Your Information</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        Please review before generating your personalized plan.
      </p>

      <Section title="Demographics">
        <Row label="Age" value={data.age} />
        <Row label="State" value={stateName} />
        <Row label="Marital Status" value={data.maritalStatus} />
        <Row label="Dependents" value={data.dependents || 0} />
        {data.veteranStatus && <Row label="Veteran" value="Yes" />}
      </Section>

      <Section title="Financial Situation">
        <Row label="Annual Income" value={formatCurrency(data.income || 0)} />
        <Row label="Monthly Take-Home" value={formatCurrency(data.takeHomePay || 0)} />
        <Row label="Savings" value={formatCurrency(data.savings || 0)} />
        <Row label="Retirement Savings" value={formatCurrency(data.retirementSavings || 0)} />
        <Row label="Credit Score" value={data.creditScore || 'Not provided'} />
        <Row label="Employment" value={data.employment || 'Not provided'} />
      </Section>

      {debts.length > 0 && (
        <Section title="Debts">
          {debts.map((d, i) => (
            <Row
              key={i}
              label={d.name || `Debt ${i + 1}`}
              value={`${formatCurrency(d.balance || 0)} at ${d.rate || 0}%`}
            />
          ))}
          <Row label="Total Debt" value={formatCurrency(totalDebt)} bold />
        </Section>
      )}

      {goalLabels.length > 0 && (
        <Section title="Goals">
          <ul className="space-y-1.5">
            {goalLabels.map((g, i) => (
              <li key={i} className="text-sm text-[var(--color-text-secondary)] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #a855f7)' }} />
                {g}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  );
}

function Section({ title, children }) {
  const gradient = SECTION_GRADIENTS[title] || 'linear-gradient(135deg, #3b82f6, #6366f1)';
  return (
    <div className="rounded-xl border border-[var(--color-border)] overflow-hidden">
      <div className="px-4 py-2.5 text-sm font-bold text-white" style={{ background: gradient }}>
        {title}
      </div>
      <div className="p-4 space-y-2">{children}</div>
    </div>
  );
}

function Row({ label, value, bold }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-[var(--color-text-secondary)]">{label}</span>
      <span className={`text-[var(--color-text)] ${bold ? 'font-bold' : ''}`}>{value}</span>
    </div>
  );
}
