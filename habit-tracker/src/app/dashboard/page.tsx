'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSession, logOut } from '../../lib/auth';
import { getItem, setItem } from '../../lib/storage';
import { STORAGE_KEYS } from '../../lib/constants';
import { Habit } from '../../types/habit';
import HabitList from '../../components/habits/HabitList';
import HabitForm from '../../components/habits/HabitForm';
import ProtectedRoute from '../../components/shared/ProtectedRoute';

export default function DashboardPage() {
  const router = useRouter();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [session, setSession] = useState(getSession());

  useEffect(() => {
    setSession(getSession());
  }, []);

  useEffect(() => {
    if (!session) return;
    const all = getItem<Habit[]>(STORAGE_KEYS.HABITS) ?? [];
    const mine = all.filter((h) => h.userId === session.userId);
    setHabits(mine);
  }, [session]);

  function saveAllHabits(updated: Habit[]) {
    const all = getItem<Habit[]>(STORAGE_KEYS.HABITS) ?? [];
    const others = all.filter((h) => h.userId !== session?.userId);
    setItem(STORAGE_KEYS.HABITS, [...others, ...updated]);
    setHabits(updated);
  }

  function handleCreate(name: string, description: string) {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      userId: session!.userId,
      name,
      description,
      frequency: 'daily',
      createdAt: new Date().toISOString(),
      completions: [],
    };

    saveAllHabits([...habits, newHabit]);
    setShowForm(false);
  }

  function handleEdit(name: string, description: string) {
    if (!editingHabit) return;

    const updated = habits.map((h) =>
      h.id === editingHabit.id ? { ...h, name, description } : h
    );

    saveAllHabits(updated);
    setEditingHabit(null);
  }

  function handleUpdate(habit: Habit) {
    const updated = habits.map((h) => (h.id === habit.id ? habit : h));
    saveAllHabits(updated);
  }

  function handleDelete(id: string) {
    saveAllHabits(habits.filter((h) => h.id !== id));
  }

  function handleLogout() {
    logOut();
    router.push('/login');
  }

  return (
    <ProtectedRoute>
      <div
        data-testid="dashboard-page"
        className="min-h-screen bg-zinc-950 text-slate-100"
      >
        <header className="border-b border-zinc-800/70 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-10">
          <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center">
                <span className="text-black text-sm font-bold">✓</span>
              </div>
              <div>
                <h1 className="text-slate-100 font-semibold text-base">
                  Habit Tracker
                </h1>
                <p className="text-xs text-zinc-500">
                  Track consistency daily
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-300 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:text-slate-200 transition"
            >
              Log Out
            </button>
          </div>
        </header>

        <main className="max-w-lg mx-auto px-4 py-6">
          <div className="mb-6">
            <h2 className="text-slate-100 text-2xl font-semibold">
              Your Habits
            </h2>
            <p className="text-zinc-500 text-sm mt-1">
              {session?.email}
            </p>
          </div>

          {habits.length === 0 && (
            <div data-testid="empty-state" className="text-center text-zinc-500 text-sm mt-10">
              No habits yet. Create your first habit.
            </div>
          )}

          {!showForm && !editingHabit && (
            <button
              onClick={() => setShowForm(true)}
              className="w-full py-3 rounded-xl bg-emerald-500 text-black font-semibold text-sm hover:bg-emerald-400 active:scale-[0.98] transition mb-6"
            >
              + Create Habit
            </button>
          )}

          {showForm && (
            <div className="mb-6">
              <HabitForm
                onSave={handleCreate}
                onCancel={() => setShowForm(false)}
              />
            </div>
          )}

          {editingHabit && (
            <div className="mb-6">
              <HabitForm
                existing={editingHabit}
                onSave={handleEdit}
                onCancel={() => setEditingHabit(null)}
              />
            </div>
          )}

          <div className="space-y-3">
            <HabitList
              habits={habits}
              onUpdate={handleUpdate}
              onEdit={(habit) => setEditingHabit(habit)}
              onDelete={handleDelete}
            />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}