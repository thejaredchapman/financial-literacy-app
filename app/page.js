'use client';

import Link from 'next/link';
import {
  BookOpen, ClipboardList, Wrench, Trophy, Flame, Zap,
  ChevronRight, Target, PieChart, TrendingUp, Calculator, Sparkles,
} from 'lucide-react';
import { modules } from '@/data/modules';
import { achievements, getLevel } from '@/data/achievements';
import useStore from '@/store/useStore';
import Card, { CardContent } from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

const toolShortcuts = [
  { href: '/tools/budget', label: 'Budget Planner', icon: PieChart, gradient: 'linear-gradient(135deg, #10b981, #14b8a6)' },
  { href: '/tools/compound-interest', label: 'Compound Interest', icon: TrendingUp, gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)' },
  { href: '/tools/debt-payoff', label: 'Debt Payoff', icon: Target, gradient: 'linear-gradient(135deg, #ef4444, #f97316)' },
  { href: '/tools/retirement', label: 'Retirement', icon: Calculator, gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
];

const statCards = [
  { key: 'xp', icon: Zap, gradient: 'linear-gradient(135deg, #f59e0b, #eab308)', label: 'XP' },
  { key: 'streak', icon: Flame, gradient: 'linear-gradient(135deg, #ef4444, #f97316)', label: 'Day Streak' },
  { key: 'lessons', icon: BookOpen, gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)', label: 'Lessons' },
  { key: 'achievements', icon: Trophy, gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)', label: 'Achievements' },
];

export default function Dashboard() {
  const completedLessons = useStore((s) => s.completedLessons);
  const unlockedAchievements = useStore((s) => s.unlockedAchievements);
  const xp = useStore((s) => s.xp);
  const streak = useStore((s) => s.streak);
  const planResults = useStore((s) => s.planResults);

  const level = getLevel(xp);
  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);

  const nextModule = modules.find((mod) =>
    mod.lessons.some((l) => !completedLessons.includes(l.id))
  );

  const getStatValue = (key) => {
    switch (key) {
      case 'xp': return xp;
      case 'streak': return streak;
      case 'lessons': return completedLessons.length;
      case 'achievements': return unlockedAchievements.length;
      default: return 0;
    }
  };

  const getStatSub = (key) => {
    switch (key) {
      case 'xp': return `Level ${level.level}`;
      case 'streak': return streak === 1 ? 'day' : 'days';
      case 'lessons': return `of ${totalLessons}`;
      case 'achievements': return `of ${achievements.length}`;
      default: return '';
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)]">
              Welcome to <span className="gradient-text">MoneyWise</span>
            </h1>
            <p className="text-[var(--color-text-secondary)]">
              Your journey to financial confidence starts here
            </p>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {statCards.map(({ key, icon: Icon, gradient, label }) => (
          <Card key={key} className="p-4 text-center overflow-hidden relative group hover:-translate-y-0.5 transition-all duration-200">
            <div className="absolute top-0 left-0 right-0 h-1" style={{ background: gradient }} />
            <div className="w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center"
              style={{ background: gradient }}>
              <Icon className={`w-5 h-5 text-white ${key === 'streak' ? 'animate-flame' : ''}`} />
            </div>
            <span className="text-2xl font-bold text-[var(--color-text)]">{getStatValue(key)}</span>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{getStatSub(key)}</p>
            <p className="text-xs font-medium text-[var(--color-text-secondary)]">{label}</p>
          </Card>
        ))}
      </div>

      {/* Level Progress with SVG Ring */}
      <Card className="p-5 mb-6" gradient="linear-gradient(135deg, #3b82f6, #8b5cf6)">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-bg-tertiary)" strokeWidth="8" />
              <circle cx="50" cy="50" r="42" fill="none" strokeWidth="8" strokeLinecap="round"
                style={{
                  stroke: 'url(#levelGrad)',
                  strokeDasharray: `${level.progress * 264} 264`,
                  transition: 'stroke-dasharray 1s ease-out',
                }}
              />
              <defs>
                <linearGradient id="levelGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-[var(--color-text)]">
              {level.level}
            </span>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-[var(--color-text)]">{level.title}</h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              {level.xpToNext > 0 ? `${level.xpToNext} XP to next level` : 'Max level reached!'}
            </p>
            <div className="mt-2">
              <ProgressBar value={level.progress * 100} size="sm" gradient="linear-gradient(90deg, #3b82f6, #8b5cf6)" />
            </div>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Continue Learning */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-[var(--color-text)] flex items-center gap-2">
              <BookOpen size={18} className="text-[var(--color-primary)]" />
              Continue Learning
            </h2>
            <Link href="/learn" className="text-sm text-[var(--color-primary)] hover:underline font-medium">
              View all
            </Link>
          </div>

          {nextModule ? (
            <Link href={`/learn/${nextModule.id}`}>
              <div className="p-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                style={{ background: 'var(--color-bg-tertiary)' }}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                      style={{ background: nextModule.gradient }}>
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--color-text)]">{nextModule.title}</h3>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {nextModule.lessons.filter((l) => completedLessons.includes(l.id)).length} of {nextModule.lessons.length} lessons
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-[var(--color-text-muted)]" />
                </div>
                <ProgressBar
                  value={nextModule.lessons.filter((l) => completedLessons.includes(l.id)).length}
                  max={nextModule.lessons.length}
                  size="sm"
                  gradient={nextModule.gradient}
                />
              </div>
            </Link>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">🎓</div>
              <p className="text-sm text-[var(--color-text-secondary)]">
                All modules completed! Check out the quizzes.
              </p>
            </div>
          )}
        </Card>

        {/* Financial Plan CTA */}
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <ClipboardList size={18} className="text-[var(--color-primary)]" />
            <h2 className="font-bold text-[var(--color-text)]">Your Financial Plan</h2>
          </div>

          {planResults ? (
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-16 h-16 shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-bg-tertiary)" strokeWidth="8" />
                    <circle cx="50" cy="50" r="42" fill="none" strokeWidth="8" strokeLinecap="round"
                      style={{
                        stroke: planResults.healthScore >= 70 ? '#10b981' : planResults.healthScore >= 40 ? '#f59e0b' : '#ef4444',
                        strokeDasharray: `${planResults.healthScore * 2.64} 264`,
                      }}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-[var(--color-text)]">
                    {planResults.healthScore}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--color-text)]">
                    Health Score: <Badge color={planResults.healthScore >= 60 ? 'green' : 'amber'}>{planResults.healthLabel?.label || 'N/A'}</Badge>
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">{planResults.actionSteps?.length || 0} action steps</p>
                </div>
              </div>
              <Link href="/plan/results">
                <Button size="sm" className="w-full">View Your Plan</Button>
              </Link>
            </div>
          ) : (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
                <ClipboardList className="w-7 h-7 text-white" />
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] mb-4">
                Get a personalized financial roadmap based on your situation and goals.
              </p>
              <Link href="/plan">
                <Button>Create Your Plan</Button>
              </Link>
            </div>
          )}
        </Card>
      </div>

      {/* Tool Shortcuts */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-[var(--color-text)] flex items-center gap-2">
            <Wrench size={18} className="text-[var(--color-primary)]" />
            Quick Tools
          </h2>
          <Link href="/tools" className="text-sm text-[var(--color-primary)] hover:underline font-medium">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {toolShortcuts.map(({ href, label, icon: Icon, gradient }) => (
            <Link key={href} href={href}>
              <Card hover className="p-4 text-center group">
                <div className="w-12 h-12 rounded-xl mx-auto mb-2 flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                  style={{ background: gradient }}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-xs font-medium text-[var(--color-text)]">{label}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
