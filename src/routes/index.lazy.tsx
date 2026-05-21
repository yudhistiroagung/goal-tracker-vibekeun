import { createLazyFileRoute } from '@tanstack/react-router';
import { ExampleFeature } from '@/features/example/components/ExampleFeature';

export const Route = createLazyFileRoute('/')({
  component: Index,
});

function Index() {
  return (
    <div className="p-4 max-w-4xl mx-auto space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Welcome Home</h2>
        <p className="text-muted-foreground">
          This is a base template using React, Vite, TypeScript, Tailwind CSS,
          TanStack Router & Query, Zustand, and shadcn/ui.
        </p>
      </div>

      <ExampleFeature />
    </div>
  );
}
