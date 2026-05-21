import { createLazyFileRoute } from '@tanstack/react-router';
import { GoalForm } from '@/features/goals/components/GoalForm';
import { GoalList } from '@/features/goals/components/GoalList';

export const Route = createLazyFileRoute('/goals')({
  component: GoalsRoute,
});

function GoalsRoute() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Goals</h1>
        <p className="text-muted-foreground">Manage your behaviour goals.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <GoalForm />
        </div>
        <div>
          <GoalList />
        </div>
      </div>
    </div>
  );
}
