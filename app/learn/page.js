'use client';

import { BookOpen, Sparkles } from 'lucide-react';
import { modules } from '@/data/modules';
import useStore from '@/store/useStore';
import ModuleCard from '@/components/learn/ModuleCard';

export default function LearnPage() {
  const completedLessons = useStore((s) => s.completedLessons);
  const quizScores = useStore((s) => s.quizScores);

  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const totalCompleted = completedLessons.length;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
          <BookOpen className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Learning Modules</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            {totalCompleted} of {totalLessons} lessons completed
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {modules.map((mod) => {
          const completedCount = mod.lessons.filter((l) =>
            completedLessons.includes(l.id)
          ).length;
          const quiz = quizScores[mod.id];
          const quizPercent = quiz ? Math.round((quiz.score / quiz.total) * 100) : undefined;

          return (
            <ModuleCard
              key={mod.id}
              module={mod}
              completedCount={completedCount}
              totalLessons={mod.lessons.length}
              quizScore={quizPercent}
            />
          );
        })}
      </div>
    </div>
  );
}
