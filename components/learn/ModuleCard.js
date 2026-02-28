'use client';

import Link from 'next/link';
import * as Icons from 'lucide-react';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';

export default function ModuleCard({ module, completedCount, totalLessons, quizScore }) {
  const Icon = Icons[module.icon] || Icons.BookOpen;
  const progress = totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0;

  return (
    <Link href={`/learn/${module.id}`}>
      <Card hover className="h-full overflow-hidden" gradient={module.gradient}>
        <div className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md"
              style={{ background: module.gradient }}>
              <Icon size={22} />
            </div>
            <div className="flex gap-2">
              {progress === 100 && (
                <Badge color="green" variant="gradient">Complete</Badge>
              )}
              {quizScore !== undefined && (
                <Badge color={quizScore >= 80 ? 'green' : quizScore >= 60 ? 'amber' : 'red'}>
                  Quiz: {quizScore}%
                </Badge>
              )}
            </div>
          </div>
          <h3 className="font-bold text-[var(--color-text)] mb-1">{module.title}</h3>
          <p className="text-sm text-[var(--color-text-secondary)] mb-4 line-clamp-2">{module.description}</p>
          <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)] mb-2">
            <span>{totalLessons} lessons</span>
            <span>{completedCount}/{totalLessons} done</span>
          </div>
          <ProgressBar value={completedCount} max={totalLessons} size="sm" gradient={module.gradient} />
        </div>
      </Card>
    </Link>
  );
}
