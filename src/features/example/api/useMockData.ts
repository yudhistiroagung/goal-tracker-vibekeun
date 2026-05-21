import { useQuery } from '@tanstack/react-query';

export const fetchMockData = async () => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return {
    message: 'Hello from mock API!',
    timestamp: new Date().toISOString(),
  };
};

export const useMockData = () => {
  return useQuery({
    queryKey: ['mockData'],
    queryFn: fetchMockData,
  });
};
