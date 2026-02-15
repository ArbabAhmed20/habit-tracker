import { NextResponse } from 'next/server';
import { readDb, writeDb, Habit } from '@/lib/db';

export async function GET() {
  const db = readDb();
  return NextResponse.json(db.habits);
}

export async function POST(request: Request) {
  const body = await request.json();
  const db = readDb();
  
  const newHabit: Habit = {
    id: Date.now().toString(),
    name: body.name,
    description: body.description || '',
    frequency: body.frequency || 'daily',
    createdAt: new Date().toISOString(),
    color: body.color || '#3b82f6',
  };
  
  db.habits.push(newHabit);
  writeDb(db);
  
  return NextResponse.json(newHabit, { status: 201 });
}
