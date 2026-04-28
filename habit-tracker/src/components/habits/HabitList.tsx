'use client';

import { Habit } from '../../types/habit';
import HabitCard from './HabitCard';

type Props = {
  habits: Habit[];
  onUpdate: (habit: Habit) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
};

export default function HabitList({ habits, onUpdate, onEdit, onDelete }: Props) {
  if (habits.length === 0) {
    return (
      <div
        data-testid="empty-state"
        className="flex flex-col items-center justify-center py-16 px-4 text-center"
      >
        <div className="w-14 h-14 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-4">
          <span className="text-2xl">🌱</span>
        </div>
        <p className="text-slate-200 font-semibold text-base mb-1">
          No habits yet
        </p>
        <p className="text-zinc-500 text-sm">
          Create your first habit to get started
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          onUpdate={onUpdate}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}