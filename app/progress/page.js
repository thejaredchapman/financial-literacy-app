'use client';

import { Trophy, Flame, Zap, BookOpen, HelpCircle, Award } from 'lucide-react';
import * as Icons from 'lucide-react';
import { modules } from '@/data/modules';
import { achievements, getLevel } from '@/data/achievements';
import useStore from '@/store/useStore';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';

const STAT_CARDS = [
  { key: 'xp', icon: Zap, gradient: 'linear-gradient(135deg, #f59e0b, #eab308)', label: 'Total XP' },
  { key: 'streak', icon: Flame, gradient: 'linear-gradient(135deg, #ef4444, #f97316)', label: 'Day Streak' },
  { key: 'lessons', icon: BookOpen, gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)', label: 'Lessons' },
  { key: 'quizzes', icon: HelpCircle, gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)', label: 'Quizzes' },
];

export default function ProgressPage() {
  const completedLessons = useStore((s) => s.completedLessons);
  const completedModules = useStore((s) => s.completedModules);
  const quizScores = useStore((s) => s.quizScores);
  const unlockedAchievements = useStore((s) => s.unlockedAchievements);
  const xp = useStore((s) => s.xp);
  const streak = useStore((s) => s.streak);
  const toolsUsed = useStore((s) => s.toolsUsed);

  const level = getLevel(xp);
  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const totalQuizzes = modules.length;
  const completedQuizzes = Object.keys(quizScores).length;

  // Check and unlock achievements
  const state = { completedLessons, completedModules, quizScores, unlockedAchievements, xp, streak, toolsUsed, planData: useStore.getState().planData };
  const unlockAchievement = useStore((s) => s.unlockAchievement);

  achievements.forEach((ach) => {
    if (!unlockedAchievements.includes(ach.id)) {
      try {
        if (ach.condition(state, modules)) {
          unlockAchievement(ach.id);
        }
      } catch {}
    }
  });

  const getStatValue = (key) => {
    switch (key) {
      case 'xp': return xp;
      case 'streak': return streak;
      case 'lessons': return `${completedLessons.length}/${totalLessons}`;
      case 'quizzes': return `${completedQuizzes}/${totalQuizzes}`;
      default: return 0;
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #eab308)' }}>
          <Trophy className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Your Progress</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Track your learning journey and achievements
          </p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {STAT_CARDS.map(({ key, icon: Icon, gradient, label }) => (
          <Card key={key} className="p-4 text-center overflow-hidden relative hover:-translate-y-0.5 transition-all duration-200">
            <div className="absolute top-0 left-0 right-0 h-1" style={{ background: gradient }} />
            <div className="w-12 h-12 rounded-xl mx-auto mb-2 flex items-center justify-center"
              style={{ background: gradient }}>
              <Icon className={`w-6 h-6 text-white ${key === 'streak' ? 'animate-flame' : ''}`} />
            </div>
            <p className="text-2xl font-bold text-[var(--color-text)]">{getStatValue(key)}</p>
            <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
          </Card>
        ))}
      </div>

      {/* Animated Level Ring */}
      <Card className="p-5 mb-8" gradient="linear-gradient(135deg, #3b82f6, #8b5cf6)">
        <div className="flex items-center gap-5">
          <div className="relative w-20 h-20 shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-bg-tertiary)" strokeWidth="8" />
              <circle cx="50" cy="50" r="42" fill="none" strokeWidth="8" strokeLinecap="round"
                style={{
                  stroke: 'url(#progressGrad)',
                  strokeDasharray: `${level.progress * 264} 264`,
                  transition: 'stroke-dasharray 1s ease-out',
                }}
              />
              <defs>
                <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-[var(--color-text)]">
              {level.level}
            </span>
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-[var(--color-text)]">{level.title}</h2>
            <p className="text-sm text-[var(--color-text-secondary)]">Level {level.level}</p>
            <div className="mt-2">
              <ProgressBar
                value={level.progress * 100}
                label={level.xpToNext > 0 ? `${level.xpToNext} XP to next level` : 'Max level reached!'}
                gradient="linear-gradient(90deg, #3b82f6, #8b5cf6)"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Achievements */}
      <h2 className="text-lg font-bold text-[var(--color-text)] mb-4">Achievements</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
        {achievements.map((ach) => {
          const unlocked = unlockedAchievements.includes(ach.id);
          const Icon = Icons[ach.icon] || Award;
          return (
            <Card key={ach.id} className={`p-4 transition-all duration-200 ${!unlocked ? 'opacity-40 grayscale' : 'hover:-translate-y-0.5'}`}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={unlocked
                    ? { background: 'linear-gradient(135deg, #f59e0b, #eab308)' }
                    : { background: 'var(--color-bg-tertiary)' }
                  }>
                  <Icon size={22} className={unlocked ? 'text-white' : 'text-[var(--color-text-muted)]'} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[var(--color-text)]">{ach.title}</h3>
                  <p className="text-xs text-[var(--color-text-muted)]">{ach.description}</p>
                  <Badge color={unlocked ? 'green' : 'gray'} variant={unlocked ? 'gradient' : 'soft'} className="mt-1">
                    {unlocked ? 'Unlocked' : `${ach.xp} XP`}
                  </Badge>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Module Progress */}
      <h2 className="text-lg font-bold text-[var(--color-text)] mb-4">Module Progress</h2>
      <div className="space-y-3">
        {modules.map((mod) => {
          const completed = mod.lessons.filter((l) => completedLessons.includes(l.id)).length;
          const quiz = quizScores[mod.id];
          return (
            <Card key={mod.id} className="p-4" gradient={mod.gradient}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs"
                    style={{ background: mod.gradient }}>
                    {completed === mod.lessons.length ? '✓' : completed}
                  </div>
                  <h3 className="text-sm font-bold text-[var(--color-text)]">{mod.title}</h3>
                </div>
                <div className="flex items-center gap-2">
                  {quiz && (
                    <Badge color={quiz.score === quiz.total ? 'green' : 'blue'} variant={quiz.score === quiz.total ? 'gradient' : 'soft'}>
                      Quiz: {quiz.score}/{quiz.total}
                    </Badge>
                  )}
                  <span className="text-xs text-[var(--color-text-muted)]">{completed}/{mod.lessons.length}</span>
                </div>
              </div>
              <ProgressBar value={completed} max={mod.lessons.length} size="sm" gradient={mod.gradient} />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
