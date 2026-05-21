import type { Goal, Task } from '@/store/useTrackerStore';

export function generateTasksForGoals(
  goals: Goal[],
  existingTasks: Task[],
): Omit<Task, 'id'>[] {
  const newTasks: Omit<Task, 'id'>[] = [];
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  goals.forEach((goal) => {
    // Target date is reached or passed? Wait, target date is when the goal ends?
    // "target date (day and hours)" in the spec.
    // Let's assume we just generate tasks for today if it matches frequency.

    const tasksForGoal = existingTasks.filter((t) => t.goalId === goal.id);

    let shouldGenerate = false;

    if (goal.frequency === 'daily') {
      // Check if there is a task for today
      const hasTaskToday = tasksForGoal.some(
        (t) => t.date.split('T')[0] === todayStr,
      );
      if (!hasTaskToday) shouldGenerate = true;
    } else if (goal.frequency === 'weekly') {
      // Check if there is a task for the current week
      const getWeek = (d: Date) => {
        const date = new Date(d.getTime());
        date.setHours(0, 0, 0, 0);
        date.setDate(date.getDate() + 3 - ((date.getDay() + 6) % 7));
        const week1 = new Date(date.getFullYear(), 0, 4);
        return (
          1 +
          Math.round(
            ((date.getTime() - week1.getTime()) / 86400000 -
              3 +
              ((week1.getDay() + 6) % 7)) /
              7,
          )
        );
      };
      const currentWeek = getWeek(today);
      const currentYear = today.getFullYear();

      const hasTaskThisWeek = tasksForGoal.some((t) => {
        const tDate = new Date(t.date);
        return (
          getWeek(tDate) === currentWeek && tDate.getFullYear() === currentYear
        );
      });
      if (!hasTaskThisWeek) shouldGenerate = true;
    } else if (goal.frequency === 'monthly') {
      const currentMonth = today.getMonth();
      const currentYear = today.getFullYear();
      const hasTaskThisMonth = tasksForGoal.some((t) => {
        const tDate = new Date(t.date);
        return (
          tDate.getMonth() === currentMonth &&
          tDate.getFullYear() === currentYear
        );
      });
      if (!hasTaskThisMonth) shouldGenerate = true;
    } else if (goal.frequency === 'one-time') {
      if (tasksForGoal.length === 0) {
        shouldGenerate = true;
      }
    }

    if (shouldGenerate) {
      newTasks.push({
        goalId: goal.id,
        date: today.toISOString(),
        completed: false,
      });
    }
  });

  return newTasks;
}
