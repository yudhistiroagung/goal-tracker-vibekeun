import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type GoalFrequency = 'daily' | 'weekly' | 'monthly' | 'one-time';

export interface Goal {
  id: string;
  name: string;
  frequency: GoalFrequency;
  targetDate: string; // ISO date string
  createdAt: string; // ISO date string
}

export interface Task {
  id: string;
  goalId: string;
  date: string; // ISO date string for when the task is scheduled
  completed: boolean;
  score?: number; // 1-5
  completedAt?: string; // ISO date string
}

interface TrackerState {
  goals: Goal[];
  tasks: Task[];
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt'>) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  completeTask: (id: string, score: number) => void;
  importData: (data: { goals: Goal[]; tasks: Task[] }) => void;
}

export const useTrackerStore = create<TrackerState>()(
  persist(
    (set) => ({
      goals: [],
      tasks: [],
      addGoal: (goalData) =>
        set((state) => ({
          goals: [
            ...state.goals,
            {
              ...goalData,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
            },
          ],
        })),
      updateGoal: (id, updates) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id ? { ...g, ...updates } : g,
          ),
        })),
      deleteGoal: (id) =>
        set((state) => ({
          goals: state.goals.filter((g) => g.id !== id),
          // Optionally, we could remove related tasks as well
          tasks: state.tasks.filter((t) => t.goalId !== id),
        })),
      addTask: (taskData) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              ...taskData,
              id: crypto.randomUUID(),
            },
          ],
        })),
      completeTask: (id, score) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id
              ? {
                  ...t,
                  completed: true,
                  score,
                  completedAt: new Date().toISOString(),
                }
              : t,
          ),
        })),
      importData: (data) =>
        set(() => ({
          goals: data.goals,
          tasks: data.tasks,
        })),
    }),
    {
      name: 'tracker-storage',
    },
  ),
);
