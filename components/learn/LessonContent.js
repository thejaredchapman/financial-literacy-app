'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, Circle, Lightbulb } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function LessonContent({ lesson, isCompleted, onComplete, moduleGradient }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-xl border border-[var(--color-border)] overflow-hidden transition-all duration-200 hover:shadow-md"
      style={expanded ? { borderLeft: '3px solid', borderImage: `${moduleGradient || 'linear-gradient(135deg, #3b82f6, #8b5cf6)'} 1` } : undefined}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 p-4 text-left hover:bg-[var(--color-surface-hover)] transition-colors"
      >
        {isCompleted ? (
          <CheckCircle size={22} className="text-emerald-500 shrink-0" />
        ) : (
          <Circle size={22} className="text-[var(--color-text-muted)] shrink-0" />
        )}
        <span className={`flex-1 font-medium text-sm ${isCompleted ? 'text-[var(--color-text-secondary)]' : 'text-[var(--color-text)]'}`}>
          {lesson.title}
        </span>
        {expanded ? <ChevronUp size={18} className="text-[var(--color-text-muted)]" /> : <ChevronDown size={18} className="text-[var(--color-text-muted)]" />}
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t border-[var(--color-border)] animate-slide-up">
          <div className="pt-4 text-sm text-[var(--color-text-secondary)] leading-relaxed space-y-3">
            {lesson.content.split('\n\n').map((paragraph, i) => (
              <p key={i} dangerouslySetInnerHTML={{
                __html: paragraph
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="text-[var(--color-text)] font-semibold">$1</strong>')
                  .replace(/\n/g, '<br />')
              }} />
            ))}
          </div>

          {lesson.keyTakeaways && lesson.keyTakeaways.length > 0 && (
            <div className="mt-4 p-4 rounded-xl"
              style={{ background: `${moduleGradient || 'linear-gradient(135deg, #3b82f6, #8b5cf6)'}10` }}>
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb size={16} className="text-amber-500" />
                <span className="text-sm font-bold text-[var(--color-text)]">Key Takeaways</span>
              </div>
              <ul className="space-y-1.5">
                {lesson.keyTakeaways.map((item, i) => (
                  <li key={i} className="text-sm text-[var(--color-text-secondary)] flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: moduleGradient || 'var(--color-primary)' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!isCompleted && (
            <div className="mt-4">
              <Button onClick={() => onComplete(lesson.id)} size="sm" variant="success">
                <CheckCircle size={16} />
                Mark as Complete
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
