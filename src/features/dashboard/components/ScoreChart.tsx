import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTrackerStore } from '@/store/useTrackerStore';

export function ScoreChart() {
  const tasks = useTrackerStore((state) => state.tasks);

  const completedTasks = tasks
    .filter((t) => t.completed && t.completedAt)
    .sort(
      (a, b) =>
        new Date(a.completedAt!).getTime() - new Date(b.completedAt!).getTime(),
    );

  // Group by date
  const dataMap = completedTasks.reduce(
    (acc, task) => {
      const dateStr = new Date(task.completedAt!).toLocaleDateString(
        undefined,
        {
          month: 'short',
          day: 'numeric',
        },
      );
      if (!acc[dateStr]) {
        acc[dateStr] = { date: dateStr, totalScore: 0, count: 0 };
      }
      acc[dateStr].totalScore += task.score || 0;
      acc[dateStr].count += 1;
      return acc;
    },
    {} as Record<string, { date: string; totalScore: number; count: number }>,
  );

  const chartData = Object.values(dataMap).map((d) => ({
    date: d.date,
    averageScore: Number((d.totalScore / d.count).toFixed(1)),
  }));

  if (chartData.length === 0) {
    return (
      <Card className="col-span-4">
        <CardHeader>
          <CardTitle>Score History</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center text-muted-foreground">
          No data to display yet. Complete some tasks to see your progress!
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>Score History</CardTitle>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis
              dataKey="date"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
              domain={[0, 5]}
            />
            <Tooltip
              cursor={{ fill: 'transparent' }}
              contentStyle={{ borderRadius: '8px', border: '1px solid #ccc' }}
            />
            <Bar
              dataKey="averageScore"
              fill="currentColor"
              radius={[4, 4, 0, 0]}
              className="fill-primary"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
