import { createLazyFileRoute } from '@tanstack/react-router';
import { ScoreChart } from '@/features/dashboard/components/ScoreChart';
import { SummaryCards } from '@/features/dashboard/components/SummaryCards';
import { TaskList } from '@/features/dashboard/components/TaskList';

export const Route = createLazyFileRoute('/')({
  component: Index,
});

function Index() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">
          Overview of your behaviour goals and tasks.
        </p>
      </div>

      <SummaryCards />
      <ScoreChart />
      <TaskList />
    </div>
  );
}
