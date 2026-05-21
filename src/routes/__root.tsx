import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/router-devtools';
import { Home, Settings, Target } from 'lucide-react';
import { useEffect } from 'react';
import { useTrackerStore } from '@/store/useTrackerStore';
import { generateTasksForGoals } from '@/utils/taskGenerator';

function RootComponent() {
  const goals = useTrackerStore((state) => state.goals);
  const tasks = useTrackerStore((state) => state.tasks);
  const addTask = useTrackerStore((state) => state.addTask);

  useEffect(() => {
    const newTasks = generateTasksForGoals(goals, tasks);
    newTasks.forEach((task) => {
      addTask(task);
    });
  }, [goals, tasks, addTask]);

  return (
    <div className="flex h-screen w-full flex-col md:flex-row bg-background text-foreground overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r bg-card p-4">
        <h1 className="font-bold text-2xl mb-8">Tracker</h1>
        <nav className="flex-1 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-2 p-2 rounded-md hover:bg-accent [&.active]:bg-accent [&.active]:text-accent-foreground"
          >
            <Home size={20} />
            Dashboard
          </Link>
          <Link
            to="/goals"
            className="flex items-center gap-2 p-2 rounded-md hover:bg-accent [&.active]:bg-accent [&.active]:text-accent-foreground"
          >
            <Target size={20} />
            Goals
          </Link>
          <Link
            to="/settings"
            className="flex items-center gap-2 p-2 rounded-md hover:bg-accent [&.active]:bg-accent [&.active]:text-accent-foreground"
          >
            <Settings size={20} />
            Settings
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-16 md:pb-0">
        <div className="p-4 md:p-8 max-w-5xl mx-auto">
          <Outlet />
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t bg-card flex justify-around p-2">
        <Link
          to="/"
          className="flex flex-col items-center p-2 text-muted-foreground [&.active]:text-foreground"
        >
          <Home size={24} />
          <span className="text-xs mt-1">Dashboard</span>
        </Link>
        <Link
          to="/goals"
          className="flex flex-col items-center p-2 text-muted-foreground [&.active]:text-foreground"
        >
          <Target size={24} />
          <span className="text-xs mt-1">Goals</span>
        </Link>
        <Link
          to="/settings"
          className="flex flex-col items-center p-2 text-muted-foreground [&.active]:text-foreground"
        >
          <Settings size={24} />
          <span className="text-xs mt-1">Settings</span>
        </Link>
      </nav>

      {/* Devtools (will be automatically stripped in production) */}
      <TanStackRouterDevtools position="bottom-right" />
      <ReactQueryDevtools initialIsOpen={false} />
    </div>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
});
