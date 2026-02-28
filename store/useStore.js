import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set, get) => ({
      // Progress
      completedLessons: [],
      completedModules: [],

      // Quiz scores: { moduleId: { score, total, answers, completedAt } }
      quizScores: {},

      // Achievements & XP
      unlockedAchievements: [],
      xp: 0,
      streak: 0,
      lastActivity: null,

      // Plan data (filled by questionnaire)
      planData: null,
      planResults: null,

      // Tool usage tracking
      toolsUsed: [],

      // Net worth history: [{ date, assets, liabilities, netWorth }]
      netWorthHistory: [],

      // Savings goals: [{ id, name, target, current, monthlyContribution, createdAt }]
      savingsGoals: [],

      // Saved/bookmarked videos
      savedVideos: [],

      // Actions
      completeLesson: (lessonId) =>
        set((state) => {
          if (state.completedLessons.includes(lessonId)) return state;
          const newCompleted = [...state.completedLessons, lessonId];
          return {
            completedLessons: newCompleted,
            xp: state.xp + 25,
            ...updateStreak(state),
          };
        }),

      completeModule: (moduleId) =>
        set((state) => {
          if (state.completedModules.includes(moduleId)) return state;
          return {
            completedModules: [...state.completedModules, moduleId],
            xp: state.xp + 100,
          };
        }),

      saveQuizScore: (moduleId, score, total, answers) =>
        set((state) => ({
          quizScores: {
            ...state.quizScores,
            [moduleId]: { score, total, answers, completedAt: new Date().toISOString() },
          },
          xp: state.xp + score * 20,
          ...updateStreak(state),
        })),

      unlockAchievement: (achievementId) =>
        set((state) => {
          if (state.unlockedAchievements.includes(achievementId)) return state;
          return {
            unlockedAchievements: [...state.unlockedAchievements, achievementId],
          };
        }),

      addXp: (amount) =>
        set((state) => ({ xp: state.xp + amount })),

      setPlanData: (data) =>
        set({ planData: data }),

      setPlanResults: (results) =>
        set({ planResults: results }),

      trackTool: (toolName) =>
        set((state) => {
          if (state.toolsUsed.includes(toolName)) return state;
          return { toolsUsed: [...state.toolsUsed, toolName] };
        }),

      addNetWorthEntry: (entry) =>
        set((state) => ({
          netWorthHistory: [...state.netWorthHistory, { ...entry, date: new Date().toISOString() }],
        })),

      addSavingsGoal: (goal) =>
        set((state) => ({
          savingsGoals: [...state.savingsGoals, { ...goal, id: Date.now().toString(), createdAt: new Date().toISOString() }],
        })),

      updateSavingsGoal: (id, updates) =>
        set((state) => ({
          savingsGoals: state.savingsGoals.map((g) => (g.id === id ? { ...g, ...updates } : g)),
        })),

      deleteSavingsGoal: (id) =>
        set((state) => ({
          savingsGoals: state.savingsGoals.filter((g) => g.id !== id),
        })),

      toggleSavedVideo: (videoId) =>
        set((state) => ({
          savedVideos: state.savedVideos.includes(videoId)
            ? state.savedVideos.filter((v) => v !== videoId)
            : [...state.savedVideos, videoId],
        })),

      resetProgress: () =>
        set({
          completedLessons: [],
          completedModules: [],
          quizScores: {},
          unlockedAchievements: [],
          xp: 0,
          streak: 0,
          lastActivity: null,
          planData: null,
          planResults: null,
          toolsUsed: [],
          netWorthHistory: [],
          savingsGoals: [],
          savedVideos: [],
        }),
    }),
    {
      name: 'financial-literacy-store',
    }
  )
);

function updateStreak(state) {
  const now = new Date();
  const today = now.toDateString();
  const last = state.lastActivity ? new Date(state.lastActivity) : null;

  if (last && last.toDateString() === today) {
    return { lastActivity: now.toISOString() };
  }

  if (last) {
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    if (last.toDateString() === yesterday.toDateString()) {
      return { streak: state.streak + 1, lastActivity: now.toISOString() };
    }
  }

  return { streak: 1, lastActivity: now.toISOString() };
}

export default useStore;
