import { createLazyFileRoute } from '@tanstack/react-router';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { GoalForm } from '@/features/goals/components/GoalForm';
import { GoalList } from '@/features/goals/components/GoalList';

export const Route = createLazyFileRoute('/goals')({
  component: GoalsRoute,
});

function GoalsRoute() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Goals</h1>
          <p className="text-muted-foreground">Manage your behaviour goals.</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="w-9 px-0 sm:w-auto sm:px-4">
              <Plus />
              <span className="hidden sm:inline">Add goal</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader className="sr-only">
              <DialogTitle>Create New Goal</DialogTitle>
            </DialogHeader>
            <GoalForm onSuccess={() => setIsOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-8">
        <GoalList />
      </div>
    </div>
  );
}
