'use client';

import { Habit, HabitCompletion } from '@/lib/db';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { format, subDays, eachDayOfInterval } from 'date-fns';

interface DashboardProps {
  habits: Habit[];
  completions: HabitCompletion[];
}

export default function Dashboard({ habits, completions }: DashboardProps) {
  const last7Days = eachDayOfInterval({
    start: subDays(new Date(), 6),
    end: new Date(),
  });

  const chartData = last7Days.map(date => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayCompletions = completions.filter(c => c.date === dateStr && c.completed);
    return {
      date: format(date, 'MMM dd'),
      completed: dayCompletions.length,
    };
  });

  const habitStats = habits.map(habit => {
    const habitCompletions = completions.filter(c => c.habitId === habit.id && c.completed);
    return {
      name: habit.name.length > 15 ? habit.name.substring(0, 15) + '...' : habit.name,
      completions: habitCompletions.length,
    };
  });

  const totalCompletions = completions.filter(c => c.completed).length;
  const avgPerDay = (totalCompletions / 30).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-6">
          <div className="text-3xl font-bold">{habits.length}</div>
          <div className="text-blue-100">Active Habits</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg p-6">
          <div className="text-3xl font-bold">{totalCompletions}</div>
          <div className="text-green-100">Total Completions</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg p-6">
          <div className="text-3xl font-bold">{avgPerDay}</div>
          <div className="text-purple-100">Avg Per Day</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">7-Day Completion Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="completed" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {habitStats.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4">Habit Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={habitStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="completions" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
