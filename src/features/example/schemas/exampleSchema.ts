import { z } from 'zod';

export const exampleFormSchema = z.object({
  username: z.string().min(2, {
    message: 'Username must be at least 2 characters.',
  }),
});

export type ExampleFormValues = z.infer<typeof exampleFormSchema>;
