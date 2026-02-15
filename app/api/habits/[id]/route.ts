import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const db = readDb();
  
  const habitIndex = db.habits.findIndex(h => h.id === id);
  if (habitIndex === -1) {
    return NextResponse.json({ error: 'Habit not found' }, { status: 404 });
  }
  
  db.habits[habitIndex] = { ...db.habits[habitIndex], ...body };
  writeDb(db);
  
  return NextResponse.json(db.habits[habitIndex]);
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = readDb();
  
  db.habits = db.habits.filter(h => h.id !== id);
  db.completions = db.completions.filter(c => c.habitId !== id);
  writeDb(db);
  
  return NextResponse.json({ success: true });
}
