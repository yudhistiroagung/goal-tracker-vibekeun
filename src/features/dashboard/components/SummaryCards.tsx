import { CheckCircle2, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTrackerStore } from '@/store/useTrackerStore';

export function SummaryCards() {
  const tasks = useTrackerStore((state) => state.tasks);

  const completedTasks = tasks.filter((t) => t.completed);
  const totalCompleted = completedTasks.length;

  const averageScore =
    totalCompleted > 0
      ? (
          completedTasks.reduce((acc, t) => acc + (t.score || 0), 0) /
          totalCompleted
        ).toFixed(1)
      : '0.0';

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Completed Tasks</CardTitle>
          <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalCompleted}</div>
          <p className="text-xs text-muted-foreground">
            Total tasks completed all time
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Average Score</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{averageScore}</div>
          <p className="text-xs text-muted-foreground">
            Average achievement score (1-5)
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
