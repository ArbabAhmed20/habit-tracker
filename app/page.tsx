'use client';

import { useState, useEffect } from 'react';
import { Habit, HabitCompletion } from '@/lib/db';
import HabitCard from '@/components/HabitCard';
import HabitForm from '@/components/HabitForm';
import Dashboard from '@/components/Dashboard';
import NotificationPrompt from '@/components/NotificationPrompt';

export default function Home() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<HabitCompletion[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [activeTab, setActiveTab] = useState<'habits' | 'dashboard'>('habits');

  const fetchHabits = async () => {
    const res = await fetch('/api/habits');
    const data = await res.json();
    setHabits(data);
  };

  const fetchCompletions = async () => {
    const res = await fetch('/api/completions');
    const data = await res.json();
    setCompletions(data);
  };

  useEffect(() => {
    fetchHabits();
    fetchCompletions();
  }, []);

  const handleCreateHabit = async (data: Partial<Habit>) => {
    await fetch('/api/habits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    fetchHabits();
    setShowForm(false);
  };

  const handleUpdateHabit = async (data: Partial<Habit>) => {
    if (!editingHabit) return;
    await fetch(`/api/habits/${editingHabit.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    fetchHabits();
    setEditingHabit(null);
  };

  const handleDeleteHabit = async (id: string) => {
    if (!confirm('Delete this habit?')) return;
    await fetch(`/api/habits/${id}`, { method: 'DELETE' });
    fetchHabits();
    fetchCompletions();
  };

  const handleToggleCompletion = async (habitId: string, date: string) => {
    const existing = completions.find(c => c.habitId === habitId && c.date === date);
    await fetch('/api/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        habitId,
        date,
        completed: !existing?.completed,
      }),
    });
    fetchCompletions();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Habit Tracker</h1>
          <p className="text-gray-600 mt-1">Build better habits, one day at a time</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('habits')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'habits'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            My Habits
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'dashboard'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Dashboard
          </button>
          {activeTab === 'habits' && (
            <button
              onClick={() => setShowForm(true)}
              className="ml-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              + New Habit
            </button>
          )}
        </div>

        {activeTab === 'habits' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {habits.length === 0 ? (
              <div className="col-span-full text-center py-12 text-gray-500">
                No habits yet. Create your first habit to get started!
              </div>
            ) : (
              habits.map(habit => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  completions={completions}
                  onToggle={handleToggleCompletion}
                  onEdit={(h) => setEditingHabit(h)}
                  onDelete={handleDeleteHabit}
                />
              ))
            )}
          </div>
        ) : (
          <Dashboard habits={habits} completions={completions} />
        )}
      </div>

      {(showForm || editingHabit) && (
        <HabitForm
          habit={editingHabit || undefined}
          onSubmit={editingHabit ? handleUpdateHabit : handleCreateHabit}
          onCancel={() => {
            setShowForm(false);
            setEditingHabit(null);
          }}
        />
      )}

      <NotificationPrompt />
    </div>
  );
}
