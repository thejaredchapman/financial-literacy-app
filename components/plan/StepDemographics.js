'use client';

import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { US_STATES } from '@/utils/validators';

const ETHNICITY_OPTIONS = [
  { value: '', label: 'Prefer not to say' },
  { value: 'african-american', label: 'Black / African American' },
  { value: 'hispanic-latino', label: 'Hispanic / Latino' },
  { value: 'asian-american', label: 'Asian American / Pacific Islander' },
  { value: 'native-american', label: 'Native American / Alaska Native' },
  { value: 'white', label: 'White / Caucasian' },
  { value: 'multiracial', label: 'Multiracial / Other' },
];

const MARITAL_OPTIONS = [
  { value: 'single', label: 'Single' },
  { value: 'married', label: 'Married' },
  { value: 'domestic-partner', label: 'Domestic Partner' },
  { value: 'divorced', label: 'Divorced' },
  { value: 'widowed', label: 'Widowed' },
];

const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'non-binary', label: 'Non-binary' },
  { value: 'prefer-not', label: 'Prefer not to say' },
];

export default function StepDemographics({ data, onChange, errors }) {
  const update = (field, value) => onChange({ ...data, [field]: value });

  return (
    <div className="space-y-4 animate-fade-in">
      <h2 className="text-xl font-bold text-[var(--color-text)]">About You</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        This information helps us personalize your plan. All data stays on your device.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Age"
          type="number"
          min={16}
          max={100}
          value={data.age || ''}
          onChange={(e) => update('age', parseInt(e.target.value) || '')}
          error={errors?.age}
        />
        <Select
          label="Gender"
          options={GENDER_OPTIONS}
          value={data.gender || ''}
          onChange={(e) => update('gender', e.target.value)}
        />
        <Select
          label="Race / Ethnicity (optional)"
          options={ETHNICITY_OPTIONS}
          value={data.ethnicity || ''}
          onChange={(e) => update('ethnicity', e.target.value)}
        />
        <Select
          label="Marital Status"
          options={MARITAL_OPTIONS}
          value={data.maritalStatus || ''}
          onChange={(e) => update('maritalStatus', e.target.value)}
        />
        <Input
          label="Number of Dependents"
          type="number"
          min={0}
          max={20}
          value={data.dependents ?? ''}
          onChange={(e) => update('dependents', parseInt(e.target.value) || 0)}
        />
        <Select
          label="State"
          options={US_STATES}
          value={data.state || ''}
          onChange={(e) => update('state', e.target.value)}
          error={errors?.state}
        />
      </div>

      <div className="flex items-center gap-3 mt-2">
        <input
          type="checkbox"
          id="veteran"
          checked={data.veteranStatus || false}
          onChange={(e) => update('veteranStatus', e.target.checked)}
          className="w-4 h-4 rounded border-[var(--color-border)] accent-[var(--color-primary)]"
        />
        <label htmlFor="veteran" className="text-sm text-[var(--color-text)]">I am a veteran or active military</label>
      </div>
    </div>
  );
}
