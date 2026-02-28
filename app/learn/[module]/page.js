'use client';

import Link from 'next/link';
import * as Icons from 'lucide-react';
import { ArrowLeft, HelpCircle } from 'lucide-react';
import { modules } from '@/data/modules';
import { videos } from '@/data/videos';
import useStore from '@/store/useStore';
import LessonContent from '@/components/learn/LessonContent';
import VideoSection from '@/components/learn/VideoSection';
import ProgressBar from '@/components/ui/ProgressBar';
import Button from '@/components/ui/Button';

export default function ModulePage({ params }) {
  const { module: moduleId } = params;
  const mod = modules.find((m) => m.id === moduleId);
  const moduleVideos = videos.filter((v) => v.moduleId === moduleId);

  const completedLessons = useStore((s) => s.completedLessons);
  const completeLesson = useStore((s) => s.completeLesson);
  const completeModule = useStore((s) => s.completeModule);
  const savedVideos = useStore((s) => s.savedVideos);
  const toggleSavedVideo = useStore((s) => s.toggleSavedVideo);

  if (!mod) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-bold text-[var(--color-text)]">Module not found</h2>
        <Link href="/learn" className="text-[var(--color-primary)] hover:underline mt-2 inline-block">
          Back to modules
        </Link>
      </div>
    );
  }

  const Icon = Icons[mod.icon] || Icons.BookOpen;
  const completedCount = mod.lessons.filter((l) => completedLessons.includes(l.id)).length;
  const allComplete = completedCount === mod.lessons.length;

  const handleComplete = (lessonId) => {
    completeLesson(lessonId);
    const newCount = completedCount + 1;
    if (newCount === mod.lessons.length) {
      completeModule(mod.id);
    }
  };

  return (
    <div className="animate-fade-in">
      <Link href="/learn" className="inline-flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] mb-4 transition-colors">
        <ArrowLeft size={16} /> Back to modules
      </Link>

      {/* Module header with gradient */}
      <div className="flex items-start gap-4 mb-6 p-5 rounded-2xl"
        style={{ background: `${mod.gradient}15` }}>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0"
          style={{ background: mod.gradient }}>
          <Icon size={26} />
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-[var(--color-text)]">{mod.title}</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">{mod.description}</p>
          <div className="mt-3 max-w-md">
            <ProgressBar
              value={completedCount}
              max={mod.lessons.length}
              label={`${completedCount} of ${mod.lessons.length} lessons`}
              gradient={mod.gradient}
            />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-lg font-bold text-[var(--color-text)] mb-2">Lessons</h2>
          {mod.lessons.map((lesson) => (
            <LessonContent
              key={lesson.id}
              lesson={lesson}
              isCompleted={completedLessons.includes(lesson.id)}
              onComplete={handleComplete}
              moduleGradient={mod.gradient}
            />
          ))}

          {allComplete && (
            <div className="mt-4 p-4 rounded-xl text-center"
              style={{ background: `${mod.gradient}10` }}>
              <p className="text-sm text-[var(--color-text-secondary)] mb-3">
                All lessons complete! Test your knowledge.
              </p>
              <Link href={`/quizzes/${mod.id}`}>
                <Button>
                  <HelpCircle size={16} />
                  Take the Quiz
                </Button>
              </Link>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <VideoSection
            videos={moduleVideos}
            savedVideos={savedVideos}
            onToggleSave={toggleSavedVideo}
          />
        </div>
      </div>
    </div>
  );
}
