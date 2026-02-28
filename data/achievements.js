export const achievements = [
  {
    id: 'first-lesson',
    title: 'First Steps',
    description: 'Complete your first lesson',
    icon: 'BookOpen',
    xp: 50,
    condition: (state) => state.completedLessons.length >= 1,
  },
  {
    id: 'module-complete',
    title: 'Module Master',
    description: 'Complete all lessons in a module',
    icon: 'GraduationCap',
    xp: 200,
    condition: (state, modules) =>
      modules.some(m => m.lessons.every(l => state.completedLessons.includes(l.id))),
  },
  {
    id: 'quiz-perfect',
    title: 'Perfect Score',
    description: 'Get 100% on any quiz',
    icon: 'Star',
    xp: 150,
    condition: (state) =>
      Object.values(state.quizScores).some(s => s.score === s.total),
  },
  {
    id: 'five-lessons',
    title: 'Knowledge Seeker',
    description: 'Complete 5 lessons',
    icon: 'Search',
    xp: 100,
    condition: (state) => state.completedLessons.length >= 5,
  },
  {
    id: 'ten-lessons',
    title: 'Dedicated Learner',
    description: 'Complete 10 lessons',
    icon: 'Brain',
    xp: 200,
    condition: (state) => state.completedLessons.length >= 10,
  },
  {
    id: 'all-lessons',
    title: 'Financial Scholar',
    description: 'Complete all lessons across all modules',
    icon: 'Award',
    xp: 500,
    condition: (state, modules) => {
      const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
      return state.completedLessons.length >= totalLessons;
    },
  },
  {
    id: 'plan-generated',
    title: 'Planner',
    description: 'Generate your personalized financial plan',
    icon: 'ClipboardList',
    xp: 150,
    condition: (state) => state.planData !== null,
  },
  {
    id: 'calculator-used',
    title: 'Number Cruncher',
    description: 'Use 3 different financial calculators',
    icon: 'Calculator',
    xp: 100,
    condition: (state) => state.toolsUsed.length >= 3,
  },
  {
    id: 'three-quizzes',
    title: 'Quiz Whiz',
    description: 'Complete 3 quizzes',
    icon: 'CheckCircle',
    xp: 150,
    condition: (state) => Object.keys(state.quizScores).length >= 3,
  },
  {
    id: 'streak-seven',
    title: 'Week Warrior',
    description: 'Maintain a 7-day learning streak',
    icon: 'Flame',
    xp: 300,
    condition: (state) => state.streak >= 7,
  },
];

export const levelThresholds = [
  { level: 1, xp: 0, title: 'Financial Novice' },
  { level: 2, xp: 100, title: 'Money Learner' },
  { level: 3, xp: 300, title: 'Budget Builder' },
  { level: 4, xp: 600, title: 'Savings Starter' },
  { level: 5, xp: 1000, title: 'Finance Explorer' },
  { level: 6, xp: 1500, title: 'Wealth Apprentice' },
  { level: 7, xp: 2100, title: 'Money Manager' },
  { level: 8, xp: 2800, title: 'Financial Strategist' },
  { level: 9, xp: 3600, title: 'Investment Sage' },
  { level: 10, xp: 4500, title: 'Financial Master' },
];

export function getLevel(xp) {
  let current = levelThresholds[0];
  for (const threshold of levelThresholds) {
    if (xp >= threshold.xp) current = threshold;
    else break;
  }
  const nextLevel = levelThresholds.find(t => t.xp > xp);
  return {
    ...current,
    xpToNext: nextLevel ? nextLevel.xp - xp : 0,
    nextLevelXp: nextLevel ? nextLevel.xp : current.xp,
    progress: nextLevel ? (xp - current.xp) / (nextLevel.xp - current.xp) : 1,
  };
}
