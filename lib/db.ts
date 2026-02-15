import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'habits.json');

export interface Habit {
  id: string;
  name: string;
  description: string;
  frequency: 'daily' | 'weekly';
  createdAt: string;
  color: string;
}

export interface HabitCompletion {
  habitId: string;
  date: string;
  completed: boolean;
}

interface Database {
  habits: Habit[];
  completions: HabitCompletion[];
}

function ensureDbExists() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ habits: [], completions: [] }, null, 2));
  }
}

export function readDb(): Database {
  ensureDbExists();
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

export function writeDb(data: Database) {
  ensureDbExists();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}
