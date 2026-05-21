import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useCounterStore } from '@/store/useCounterStore';
import { useMockData } from '../api/useMockData';
import {
  type ExampleFormValues,
  exampleFormSchema,
} from '../schemas/exampleSchema';

export function ExampleFeature() {
  const { count, increment, decrement } = useCounterStore();
  const { data, isLoading, error } = useMockData();

  const form = useForm<ExampleFormValues>({
    resolver: zodResolver(exampleFormSchema),
    defaultValues: {
      username: '',
    },
  });

  function onSubmit(values: ExampleFormValues) {
    alert(`Form submitted with: ${JSON.stringify(values, null, 2)}`);
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {/* Zustand Example */}
      <div className="p-6 border rounded-lg shadow-sm bg-card text-card-foreground">
        <h3 className="text-xl font-semibold mb-4">Zustand Counter</h3>
        <div className="flex items-center gap-4 mb-4">
          <Button variant="outline" onClick={decrement}>
            -
          </Button>
          <span className="text-2xl font-bold w-8 text-center">{count}</span>
          <Button variant="outline" onClick={increment}>
            +
          </Button>
        </div>
      </div>

      {/* React Query Example */}
      <div className="p-6 border rounded-lg shadow-sm bg-card text-card-foreground">
        <h3 className="text-xl font-semibold mb-4">React Query Data</h3>
        {isLoading ? (
          <p className="text-muted-foreground animate-pulse">
            Loading mock data...
          </p>
        ) : error ? (
          <p className="text-destructive">Error loading data.</p>
        ) : (
          <div className="space-y-2">
            <p className="font-medium text-primary">{data?.message}</p>
            <p className="text-sm text-muted-foreground">
              Fetched at: {data?.timestamp}
            </p>
          </div>
        )}
      </div>

      {/* React Hook Form + Zod Example */}
      <div className="p-6 border rounded-lg shadow-sm bg-card text-card-foreground md:col-span-2">
        <h3 className="text-xl font-semibold mb-4">React Hook Form + Zod</h3>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 max-w-sm"
          >
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input placeholder="shadcn" {...field} />
                  </FormControl>
                  <FormDescription>
                    This is your public display name.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Submit</Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
