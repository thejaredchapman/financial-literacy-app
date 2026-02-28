'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ClipboardList, ChevronLeft, ChevronRight, Sparkles, Check } from 'lucide-react';
import useStore from '@/store/useStore';
import Button from '@/components/ui/Button';
import { validateStep } from '@/utils/validators';
import { generatePlan } from '@/utils/plan-generator';
import StepDemographics from '@/components/plan/StepDemographics';
import StepFinancial from '@/components/plan/StepFinancial';
import StepDebt from '@/components/plan/StepDebt';
import StepCareer from '@/components/plan/StepCareer';
import StepGoals from '@/components/plan/StepGoals';
import StepReview from '@/components/plan/StepReview';

const STEPS = [
  { label: 'About You', component: StepDemographics },
  { label: 'Finances', component: StepFinancial },
  { label: 'Debt', component: StepDebt },
  { label: 'Career', component: StepCareer },
  { label: 'Goals', component: StepGoals },
  { label: 'Review', component: StepReview },
];

const STEP_GRADIENTS = [
  'linear-gradient(135deg, #3b82f6, #6366f1)',
  'linear-gradient(135deg, #10b981, #14b8a6)',
  'linear-gradient(135deg, #ef4444, #f97316)',
  'linear-gradient(135deg, #06b6d4, #0ea5e9)',
  'linear-gradient(135deg, #8b5cf6, #a855f7)',
  'linear-gradient(135deg, #f59e0b, #eab308)',
];

export default function PlanPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState({});
  const [errors, setErrors] = useState({});
  const setPlanData = useStore((s) => s.setPlanData);
  const setPlanResults = useStore((s) => s.setPlanResults);
  const existingPlan = useStore((s) => s.planResults);

  const StepComponent = STEPS[step].component;

  const next = () => {
    const { isValid, errors: stepErrors } = validateStep(step, data);
    if (!isValid) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    if (step < STEPS.length - 1) setStep(step + 1);
  };

  const back = () => {
    if (step > 0) setStep(step - 1);
  };

  const generate = () => {
    const results = generatePlan(data);
    setPlanData(data);
    setPlanResults(results);
    router.push('/plan/results');
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
          <ClipboardList className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Your Financial Plan</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Answer a few questions to get a personalized financial roadmap
          </p>
        </div>
      </div>

      {existingPlan && (
        <div className="mb-6 p-4 rounded-xl border border-[var(--color-border)]"
          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.05), rgba(139,92,246,0.05))' }}>
          <p className="text-sm text-[var(--color-text-secondary)]">
            You already have a generated plan.{' '}
            <button
              onClick={() => router.push('/plan/results')}
              className="text-[var(--color-primary)] hover:underline font-semibold"
            >
              View your plan
            </button>{' '}
            or fill out the form below to create a new one.
          </p>
        </div>
      )}

      {/* Step indicators with connecting lines */}
      <div className="flex items-center gap-0 mb-8 overflow-x-auto pb-2">
        {STEPS.map((s, i) => {
          const isCompleted = i < step;
          const isActive = i === step;
          const isFuture = i > step;

          return (
            <div key={i} className="flex items-center">
              <button
                onClick={() => i < step && setStep(i)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-300
                  ${isActive ? 'text-white shadow-lg scale-105' : ''}
                  ${isCompleted ? 'text-white cursor-pointer hover:opacity-90' : ''}
                  ${isFuture ? 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]' : ''}`}
                style={isActive ? {
                  background: STEP_GRADIENTS[i],
                  boxShadow: '0 4px 15px rgba(99, 102, 241, 0.3)',
                } : isCompleted ? {
                  background: 'linear-gradient(135deg, #10b981, #14b8a6)',
                } : undefined}
              >
                <span className="w-6 h-6 rounded-full flex items-center justify-center bg-white/20 text-[10px] font-bold">
                  {isCompleted ? <Check size={12} /> : i + 1}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {i < STEPS.length - 1 && (
                <div className={`w-6 h-0.5 transition-colors duration-300 ${i < step ? 'bg-emerald-500' : 'bg-[var(--color-border)]'}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step content */}
      <div className="max-w-2xl">
        <StepComponent data={data} onChange={setData} errors={errors} />

        <div className="flex items-center justify-between mt-8 pt-4 border-t border-[var(--color-border)]">
          <Button onClick={back} variant="ghost" disabled={step === 0}>
            <ChevronLeft size={16} /> Back
          </Button>

          {step === STEPS.length - 1 ? (
            <Button onClick={generate} size="lg">
              <Sparkles size={18} />
              Generate My Plan
            </Button>
          ) : (
            <Button onClick={next}>
              Next <ChevronRight size={16} />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
