import { subDays } from 'date-fns';
import { HabitCompletion } from './db';

export function calculateStreak(completions: HabitCompletion[]): number {
  if (completions.length === 0) return 0;
  
  const sortedDates = completions
    .filter(c => c.completed)
    .map(c => new Date(c.date))
    .sort((a, b) => b.getTime() - a.getTime());
  
  if (sortedDates.length === 0) return 0;
  
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  for (let i = 0; i < sortedDates.length; i++) {
    const expectedDate = subDays(today, streak);
    const currentDate = sortedDates[i];
    currentDate.setHours(0, 0, 0, 0);
    
    if (currentDate.getTime() === expectedDate.getTime()) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
}

export function calculateCompletionRate(completions: HabitCompletion[], days: number = 30): number {
  const recentCompletions = completions.filter(c => {
    const date = new Date(c.date);
    const cutoff = subDays(new Date(), days);
    return date >= cutoff;
  });
  
  if (recentCompletions.length === 0) return 0;
  
  const completed = recentCompletions.filter(c => c.completed).length;
  return Math.round((completed / days) * 100);
}
