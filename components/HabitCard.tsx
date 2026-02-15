'use client';

import { Habit, HabitCompletion } from '@/lib/db';
import { calculateStreak, calculateCompletionRate } from '@/lib/utils';
import { format } from 'date-fns';

interface HabitCardProps {
  habit: Habit;
  completions: HabitCompletion[];
  onToggle: (habitId: string, date: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (habitId: string) => void;
}

export default function HabitCard({ habit, completions, onToggle, onEdit, onDelete }: HabitCardProps) {
  const today = format(new Date(), 'yyyy-MM-dd');
  const isCompletedToday = completions.some(c => c.habitId === habit.id && c.date === today && c.completed);
  const streak = calculateStreak(completions.filter(c => c.habitId === habit.id));
  const completionRate = calculateCompletionRate(completions.filter(c => c.habitId === habit.id));

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: habit.color }}></div>
            <h3 className="text-xl font-semibold text-gray-800">{habit.name}</h3>
          </div>
          {habit.description && (
            <p className="text-gray-600 text-sm">{habit.description}</p>
          )}
        </div>
        <div className="flex gap-2">
          <button onClick={() => onEdit(habit)} className="text-blue-600 hover:text-blue-800">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button onClick={() => onDelete(habit.id)} className="text-red-600 hover:text-red-800">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{streak}</div>
            <div className="text-xs text-gray-500">Day Streak</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{completionRate}%</div>
            <div className="text-xs text-gray-500">30-Day Rate</div>
          </div>
        </div>
        <button
          onClick={() => onToggle(habit.id, today)}
          className={`px-6 py-2 rounded-full font-medium transition-colors ${
            isCompletedToday
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {isCompletedToday ? '✓ Done' : 'Mark Done'}
        </button>
      </div>

      <div className="text-xs text-gray-500 capitalize">
        {habit.frequency} habit
      </div>
    </div>
  );
}
