'use client';

import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';

const EDUCATION_OPTIONS = [
  { value: 'high-school', label: 'High School / GED' },
  { value: 'some-college', label: 'Some College' },
  { value: 'associates', label: 'Associate\'s Degree' },
  { value: 'bachelors', label: 'Bachelor\'s Degree' },
  { value: 'masters', label: 'Master\'s Degree' },
  { value: 'doctorate', label: 'Doctorate / Professional' },
  { value: 'trade', label: 'Trade / Vocational' },
];

const CAREER_STAGE_OPTIONS = [
  { value: 'entry', label: 'Entry Level (0-2 years)' },
  { value: 'early', label: 'Early Career (3-5 years)' },
  { value: 'mid', label: 'Mid Career (6-15 years)' },
  { value: 'senior', label: 'Senior (15+ years)' },
  { value: 'transitioning', label: 'Career Transitioning' },
  { value: 'retired', label: 'Retired' },
];

export default function StepCareer({ data, onChange }) {
  const update = (field, value) => onChange({ ...data, [field]: value });

  return (
    <div className="space-y-4 animate-fade-in">
      <h2 className="text-xl font-bold text-[var(--color-text)]">Career & Education</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        This helps us tailor advice to your career trajectory. All fields are optional.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <Select
          label="Education Level"
          options={EDUCATION_OPTIONS}
          value={data.education || ''}
          onChange={(e) => update('education', e.target.value)}
        />
        <Select
          label="Career Stage"
          options={CAREER_STAGE_OPTIONS}
          value={data.careerStage || ''}
          onChange={(e) => update('careerStage', e.target.value)}
        />
        <Input
          label="Career Field"
          placeholder="e.g., Healthcare, Tech, Education"
          value={data.careerField || ''}
          onChange={(e) => update('careerField', e.target.value)}
        />
        <Input
          label="Years of Experience"
          type="number"
          min={0}
          max={50}
          value={data.yearsExperience || ''}
          onChange={(e) => update('yearsExperience', parseInt(e.target.value) || '')}
        />
      </div>
    </div>
  );
}
