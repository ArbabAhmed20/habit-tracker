import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

export async function GET() {
  const db = readDb();
  return NextResponse.json(db.completions);
}

export async function POST(request: Request) {
  const body = await request.json();
  const db = readDb();
  
  const existingIndex = db.completions.findIndex(
    c => c.habitId === body.habitId && c.date === body.date
  );
  
  if (existingIndex !== -1) {
    db.completions[existingIndex].completed = body.completed;
  } else {
    db.completions.push({
      habitId: body.habitId,
      date: body.date,
      completed: body.completed,
    });
  }
  
  writeDb(db);
  return NextResponse.json({ success: true });
}
