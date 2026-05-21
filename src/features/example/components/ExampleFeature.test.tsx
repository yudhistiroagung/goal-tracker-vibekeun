import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ExampleFeature } from './ExampleFeature';

const queryClient = new QueryClient();

describe('ExampleFeature', () => {
  it('renders Zustand counter and increments correctly', async () => {
    render(
      <QueryClientProvider client={queryClient}>
        <ExampleFeature />
      </QueryClientProvider>,
    );

    // Check if counter is initially 0
    expect(screen.getByText('0')).toBeInTheDocument();

    // Find and click the increment button
    const incrementButton = screen.getByText('+');
    fireEvent.click(incrementButton);

    // Check if counter becomes 1
    expect(screen.getByText('1')).toBeInTheDocument();
  });
});
