import { z } from 'zod';

const goalFrequencySchema = z.enum(['daily', 'weekly', 'monthly', 'one-time']);

const goalSchema = z.object({
  id: z.string(),
  name: z.string(),
  frequency: goalFrequencySchema,
  targetDate: z.string(),
  createdAt: z.string(),
});

const taskSchema = z.object({
  id: z.string(),
  goalId: z.string(),
  date: z.string(),
  completed: z.boolean(),
  score: z.number().optional(),
  completedAt: z.string().optional(),
});

export const backupSchema = z.object({
  goals: z.array(goalSchema),
  tasks: z.array(taskSchema),
});

export type BackupData = z.infer<typeof backupSchema>;
