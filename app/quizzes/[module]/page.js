'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, XCircle, ChevronRight, RotateCcw, Trophy, Sparkles } from 'lucide-react';
import { modules } from '@/data/modules';
import { quizzes } from '@/data/quizzes';
import useStore from '@/store/useStore';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import ConfettiEffect from '@/components/ui/ConfettiEffect';

export default function QuizPage({ params }) {
  const { module: moduleId } = params;
  const mod = modules.find((m) => m.id === moduleId);
  const questions = quizzes[moduleId] || [];

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const saveQuizScore = useStore((s) => s.saveQuizScore);

  if (!mod) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-bold text-[var(--color-text)]">Quiz not found</h2>
        <Link href="/quizzes" className="text-[var(--color-primary)] hover:underline mt-2 inline-block">
          Back to quizzes
        </Link>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-bold text-[var(--color-text)]">No questions yet</h2>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1">Quiz coming soon for {mod.title}</p>
        <Link href="/quizzes" className="text-[var(--color-primary)] hover:underline mt-2 inline-block">
          Back to quizzes
        </Link>
      </div>
    );
  }

  const question = questions[current];

  const handleAnswer = (index) => {
    if (answered) return;
    setSelected(index);
    setAnswered(true);
    setAnswers([...answers, { questionId: question.id, selected: index, correct: index === question.correctIndex }]);
  };

  const nextQuestion = () => {
    if (current + 1 >= questions.length) {
      const totalCorrect = [...answers].filter(a => a.correct).length;
      saveQuizScore(moduleId, totalCorrect, questions.length, answers);
      setFinished(true);
      if (totalCorrect / questions.length >= 0.7) {
        setShowConfetti(true);
      }
    } else {
      setCurrent(current + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setAnswers([]);
    setFinished(false);
    setShowConfetti(false);
  };

  if (finished) {
    const finalScore = answers.filter((a) => a.correct).length;
    const percent = Math.round((finalScore / questions.length) * 100);
    const isPerfect = percent === 100;
    const isGood = percent >= 70;

    return (
      <div className="max-w-lg mx-auto text-center py-8 animate-bounce-in">
        <ConfettiEffect active={showConfetti} />

        <div className="w-20 h-20 rounded-2xl mx-auto mb-4 flex items-center justify-center"
          style={{ background: isPerfect ? 'linear-gradient(135deg, #f59e0b, #eab308)' : isGood ? mod.gradient : 'var(--color-bg-tertiary)' }}>
          {isPerfect ? (
            <Sparkles className="w-10 h-10 text-white" />
          ) : (
            <Trophy className={`w-10 h-10 ${isGood ? 'text-white' : 'text-[var(--color-text-muted)]'}`} />
          )}
        </div>

        <h2 className="text-2xl font-bold text-[var(--color-text)] mb-2">
          {isPerfect ? 'Perfect Score!' : isGood ? 'Great Job!' : 'Keep Learning!'}
        </h2>

        <div className="relative inline-block mb-2">
          <span className="text-5xl font-bold" style={{
            background: isPerfect ? 'linear-gradient(135deg, #f59e0b, #eab308)' : mod.gradient,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            {finalScore}/{questions.length}
          </span>
        </div>

        <p className="text-[var(--color-text-secondary)] mb-1">{percent}% correct</p>
        <p className="text-sm text-[var(--color-text-muted)] mb-6">
          +{finalScore * 20} XP earned
        </p>

        <div className="flex gap-3 justify-center">
          <Button onClick={restart} variant="outline">
            <RotateCcw size={16} /> Retry
          </Button>
          <Link href="/quizzes">
            <Button>Back to Quizzes</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Link href="/quizzes" className="inline-flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] mb-4 transition-colors">
        <ArrowLeft size={16} /> Back to quizzes
      </Link>

      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-bold text-[var(--color-text)]">{mod.title} Quiz</h1>
          <span className="text-sm font-medium text-[var(--color-text-muted)]">
            {current + 1} / {questions.length}
          </span>
        </div>

        <ProgressBar
          value={current + 1}
          max={questions.length}
          size="sm"
          gradient={mod.gradient}
          className="mb-6"
        />

        <Card className="p-6" gradient={mod.gradient}>
          <h2 className="text-lg font-bold text-[var(--color-text)] mb-5">{question.question}</h2>

          <div className="space-y-3">
            {question.options.map((option, i) => {
              const isCorrect = i === question.correctIndex;
              const isSelected = i === selected;
              let borderColor = 'var(--color-border)';
              let bgColor = 'transparent';
              let extraClass = 'hover:bg-[var(--color-surface-hover)] hover:border-[var(--color-primary)]';

              if (answered) {
                extraClass = '';
                if (isCorrect) {
                  borderColor = '#10b981';
                  bgColor = 'rgba(16, 185, 129, 0.08)';
                } else if (isSelected && !isCorrect) {
                  borderColor = '#ef4444';
                  bgColor = 'rgba(239, 68, 68, 0.08)';
                } else {
                  borderColor = 'var(--color-border)';
                  extraClass = 'opacity-50';
                }
              } else if (isSelected) {
                borderColor = '#6366f1';
                bgColor = 'rgba(99, 102, 241, 0.08)';
                extraClass = '';
              }

              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  disabled={answered}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-3 ${extraClass}
                    ${answered && isSelected && !isCorrect ? 'animate-[shake_0.3s_ease-in-out]' : ''}`}
                  style={{ borderColor, backgroundColor: bgColor }}
                >
                  <span className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0"
                    style={{ borderColor }}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-sm text-[var(--color-text)] font-medium">{option}</span>
                  {answered && isCorrect && <CheckCircle size={20} className="ml-auto text-emerald-500" />}
                  {answered && isSelected && !isCorrect && <XCircle size={20} className="ml-auto text-red-500" />}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className={`mt-5 p-4 rounded-xl animate-slide-up ${selected === question.correctIndex
              ? 'border border-emerald-200 dark:border-emerald-800'
              : 'border border-amber-200 dark:border-amber-800'
            }`}
              style={{
                background: selected === question.correctIndex
                  ? 'rgba(16, 185, 129, 0.08)'
                  : 'rgba(245, 158, 11, 0.08)'
              }}
            >
              <p className="text-sm font-bold mb-1 text-[var(--color-text)]">
                {selected === question.correctIndex ? 'Correct!' : 'Not quite.'}
              </p>
              <p className="text-sm text-[var(--color-text-secondary)]">{question.explanation}</p>
            </div>
          )}

          {answered && (
            <div className="mt-5 flex justify-end">
              <Button onClick={nextQuestion}>
                {current + 1 >= questions.length ? 'See Results' : 'Next'} <ChevronRight size={16} />
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
