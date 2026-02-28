'use client';

import { Plus, Trash2 } from 'lucide-react';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';

const DEBT_TYPES = [
  { value: 'credit-card', label: 'Credit Card' },
  { value: 'student-loan', label: 'Student Loan' },
  { value: 'car-loan', label: 'Car Loan' },
  { value: 'personal-loan', label: 'Personal Loan' },
  { value: 'medical', label: 'Medical Debt' },
  { value: 'mortgage', label: 'Mortgage' },
  { value: 'other', label: 'Other' },
];

const emptyDebt = { name: '', type: 'credit-card', balance: '', rate: '', minimumPayment: '' };

export default function StepDebt({ data, onChange }) {
  const debts = data.debts || [];

  const addDebt = () => {
    onChange({ ...data, debts: [...debts, { ...emptyDebt }] });
  };

  const removeDebt = (index) => {
    onChange({ ...data, debts: debts.filter((_, i) => i !== index) });
  };

  const updateDebt = (index, field, value) => {
    const updated = debts.map((d, i) =>
      i === index ? { ...d, [field]: value } : d
    );
    onChange({ ...data, debts: updated });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <h2 className="text-xl font-bold text-[var(--color-text)]">Debt Details</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        Add any debts you currently have. This helps us create a payoff strategy.
      </p>

      {debts.length === 0 && (
        <div className="text-center py-8 border-2 border-dashed border-[var(--color-border)] rounded-xl">
          <p className="text-[var(--color-text-muted)] mb-3">No debts added yet</p>
          <Button onClick={addDebt} variant="outline" size="sm">
            <Plus size={16} /> Add a Debt
          </Button>
        </div>
      )}

      {debts.map((debt, i) => (
        <div key={i} className="p-4 rounded-xl border border-[var(--color-border)] space-y-3"
          style={{ borderLeft: '3px solid', borderImage: 'linear-gradient(135deg, #ef4444, #f97316) 1' }}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[var(--color-text)]">Debt {i + 1}</span>
            <button
              onClick={() => removeDebt(i)}
              className="p-1.5 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-danger)] hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              aria-label="Remove debt"
            >
              <Trash2 size={16} />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <Input
              label="Name"
              placeholder="e.g., Chase Visa"
              value={debt.name}
              onChange={(e) => updateDebt(i, 'name', e.target.value)}
            />
            <Select
              label="Type"
              options={DEBT_TYPES}
              value={debt.type}
              onChange={(e) => updateDebt(i, 'type', e.target.value)}
            />
            <Input
              label="Balance"
              type="number"
              min={0}
              prefix="$"
              value={debt.balance}
              onChange={(e) => updateDebt(i, 'balance', parseFloat(e.target.value) || '')}
            />
            <Input
              label="Interest Rate"
              type="number"
              min={0}
              max={100}
              step={0.1}
              suffix="%"
              value={debt.rate}
              onChange={(e) => updateDebt(i, 'rate', parseFloat(e.target.value) || '')}
            />
            <Input
              label="Minimum Monthly Payment"
              type="number"
              min={0}
              prefix="$"
              value={debt.minimumPayment}
              onChange={(e) => updateDebt(i, 'minimumPayment', parseFloat(e.target.value) || '')}
            />
          </div>
        </div>
      ))}

      {debts.length > 0 && (
        <Button onClick={addDebt} variant="outline" size="sm">
          <Plus size={16} /> Add Another Debt
        </Button>
      )}
    </div>
  );
}
