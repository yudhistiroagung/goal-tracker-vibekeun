import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTrackerStore } from '@/store/useTrackerStore';

export function TaskList() {
  const tasks = useTrackerStore((state) => state.tasks);
  const goals = useTrackerStore((state) => state.goals);
  const completeTask = useTrackerStore((state) => state.completeTask);

  const pendingTasks = tasks.filter((t) => !t.completed);

  if (pendingTasks.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-muted-foreground">
          No pending tasks. You're all caught up!
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Pending Tasks</h2>
      <div className="grid gap-4">
        {pendingTasks.map((task) => {
          const goal = goals.find((g) => g.id === task.goalId);
          if (!goal) return null;

          return (
            <TaskItem
              key={task.id}
              task={task}
              goalName={goal.name}
              onComplete={(score) => completeTask(task.id, score)}
            />
          );
        })}
      </div>
    </div>
  );
}

function TaskItem({
  task,
  goalName,
  onComplete,
}: {
  task: any;
  goalName: string;
  onComplete: (score: number) => void;
}) {
  const [selectedScore, setSelectedScore] = useState<number | null>(null);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{goalName}</CardTitle>
        <p className="text-sm text-muted-foreground">
          Scheduled for: {new Date(task.date).toLocaleDateString()}
        </p>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium">How well did you do?</p>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((score) => (
                <button
                  key={score}
                  type="button"
                  onClick={() => setSelectedScore(score)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors ${
                    selectedScore === score
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {score}
                </button>
              ))}
            </div>
          </div>
          <Button
            onClick={() => selectedScore && onComplete(selectedScore)}
            className="w-full sm:w-auto"
            disabled={!selectedScore}
          >
            <CheckCircle2 className="mr-2 h-4 w-4" />
            Mark Complete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
