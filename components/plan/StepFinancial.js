'use client';

import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';

const EMPLOYMENT_OPTIONS = [
  { value: 'full-time', label: 'Full-time employed' },
  { value: 'part-time', label: 'Part-time employed' },
  { value: 'self-employed', label: 'Self-employed' },
  { value: '1099', label: 'Independent contractor (1099)' },
  { value: 'contract', label: 'Contract/temporary' },
  { value: 'unemployed', label: 'Currently unemployed' },
  { value: 'retired', label: 'Retired' },
  { value: 'student', label: 'Student' },
];

const CREDIT_RANGE = [
  { value: '', label: 'Not sure' },
  { value: '350', label: 'Poor (300-579)' },
  { value: '620', label: 'Fair (580-669)' },
  { value: '700', label: 'Good (670-739)' },
  { value: '770', label: 'Very Good (740-799)' },
  { value: '825', label: 'Excellent (800-850)' },
];

export default function StepFinancial({ data, onChange, errors }) {
  const update = (field, value) => onChange({ ...data, [field]: value });

  return (
    <div className="space-y-4 animate-fade-in">
      <h2 className="text-xl font-bold text-[var(--color-text)]">Financial Situation</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        Help us understand your current financial picture.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Annual Gross Income"
          type="number"
          min={0}
          prefix="$"
          value={data.income || ''}
          onChange={(e) => update('income', parseInt(e.target.value) || '')}
          error={errors?.income}
        />
        <Input
          label="Monthly Take-Home Pay"
          type="number"
          min={0}
          prefix="$"
          value={data.takeHomePay || ''}
          onChange={(e) => update('takeHomePay', parseInt(e.target.value) || '')}
        />
        <Input
          label="Total Savings"
          type="number"
          min={0}
          prefix="$"
          value={data.savings || ''}
          onChange={(e) => update('savings', parseInt(e.target.value) || '')}
        />
        <Select
          label="Credit Score Range"
          options={CREDIT_RANGE}
          value={data.creditScore || ''}
          onChange={(e) => update('creditScore', parseInt(e.target.value) || '')}
          error={errors?.creditScore}
        />
        <Select
          label="Employment Status"
          options={EMPLOYMENT_OPTIONS}
          value={data.employment || ''}
          onChange={(e) => update('employment', e.target.value)}
        />
        <Input
          label="Retirement Savings (401k, IRA, etc.)"
          type="number"
          min={0}
          prefix="$"
          value={data.retirementSavings || ''}
          onChange={(e) => update('retirementSavings', parseInt(e.target.value) || '')}
        />
      </div>

      <div className="flex items-center gap-3 mt-2">
        <input
          type="checkbox"
          id="insurance"
          checked={data.hasInsurance || false}
          onChange={(e) => update('hasInsurance', e.target.checked)}
          className="w-4 h-4 rounded border-[var(--color-border)] accent-[var(--color-primary)]"
        />
        <label htmlFor="insurance" className="text-sm text-[var(--color-text)]">I have health insurance</label>
      </div>
    </div>
  );
}
