'use client';

import Link from 'next/link';
import { HelpCircle, CheckCircle, ChevronRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import { modules } from '@/data/modules';
import { quizzes } from '@/data/quizzes';
import useStore from '@/store/useStore';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

export default function QuizzesPage() {
  const quizScores = useStore((s) => s.quizScores);

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #8b5cf6, #a855f7)' }}>
          <HelpCircle className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Quizzes</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Test your knowledge and earn XP
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((mod) => {
          const quiz = quizzes[mod.id];
          const score = quizScores[mod.id];
          const questionCount = quiz ? quiz.length : 0;
          const Icon = Icons[mod.icon] || Icons.BookOpen;
          const percent = score ? Math.round((score.score / score.total) * 100) : null;

          return (
            <Link key={mod.id} href={`/quizzes/${mod.id}`}>
              <Card hover className="h-full overflow-hidden" gradient={mod.gradient}>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
                      style={{ background: mod.gradient }}>
                      <Icon size={20} />
                    </div>
                    {score ? (
                      <Badge
                        color={percent === 100 ? 'green' : percent >= 70 ? 'blue' : 'amber'}
                        variant={percent === 100 ? 'gradient' : 'soft'}
                      >
                        {score.score}/{score.total}
                      </Badge>
                    ) : (
                      questionCount > 0 && <Badge color="purple">New</Badge>
                    )}
                  </div>
                  <h3 className="font-bold text-[var(--color-text)] mb-1">{mod.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mb-3">
                    {questionCount > 0 ? `${questionCount} questions` : 'Coming soon'}
                  </p>
                  {score ? (
                    <div className="flex items-center gap-2 text-sm text-emerald-500 font-medium">
                      <CheckCircle size={16} />
                      <span>Completed - {percent}%</span>
                    </div>
                  ) : questionCount > 0 ? (
                    <div className="flex items-center gap-1 text-sm font-semibold gradient-text">
                      Take Quiz <ChevronRight size={16} />
                    </div>
                  ) : (
                    <div className="text-sm text-[var(--color-text-muted)]">No quiz available yet</div>
                  )}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
