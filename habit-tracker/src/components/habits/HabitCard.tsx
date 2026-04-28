'use client';

import { useState } from 'react';
import { Habit } from '../../types/habit';
import { getHabitSlug } from '../../lib/slug';
import { calculateCurrentStreak } from '../../lib/streaks';
import { toggleHabitCompletion } from '../../lib/habits';

type Props = {
  habit: Habit;
  onUpdate: (habit: Habit) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
};

export default function HabitCard({ habit, onUpdate, onEdit, onDelete }: Props) {
  const [confirming, setConfirming] = useState(false);
  const slug = getHabitSlug(habit.name);
  const today = new Date().toISOString().split('T')[0];
  const isCompleted = habit.completions.includes(today);
  const streak = calculateCurrentStreak(habit.completions);

  function handleToggle() {
    const updated = toggleHabitCompletion(habit, today);
    onUpdate(updated);
  }

  return (
    <div
      data-testid={`habit-card-${slug}`}
      className={`rounded-2xl border p-4 mb-3 transition-all duration-200 ${
        isCompleted
          ? 'bg-zinc-900 border-emerald-500/40'
          : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-slate-100 font-semibold text-base leading-snug truncate">
            {habit.name}
          </h3>

          {habit.description && (
            <p className="text-zinc-400 text-sm mt-1 leading-relaxed">
              {habit.description}
            </p>
          )}

          <div className="flex items-center gap-2 mt-2">
            <span className="text-emerald-400 text-xs font-medium">
              🔥 {streak} day streak
            </span>
          </div>
        </div>

        <button
          data-testid={`habit-complete-${slug}`}
          onClick={handleToggle}
          className={`shrink-0 px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
            isCompleted
              ? 'bg-emerald-500 text-black hover:bg-emerald-400'
              : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
          }`}
        >
          {isCompleted ? 'Done' : 'Mark'}
        </button>
      </div>

      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-zinc-800">
        <button
          data-testid={`habit-edit-${slug}`}
          onClick={() => onEdit(habit)}
          className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-300 bg-zinc-800 hover:bg-zinc-700 transition"
        >
          Edit
        </button>

        {!confirming ? (
          <button
            data-testid={`habit-delete-${slug}`}
            onClick={() => setConfirming(true)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-red-400 bg-zinc-800 hover:bg-red-500/10 hover:text-red-300 transition"
          >
            Delete
          </button>
        ) : (
          <button
            data-testid="confirm-delete-button"
            onClick={() => onDelete(habit.id)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-red-600 hover:bg-red-700 transition"
          >
            Confirm
          </button>
        )}
      </div>
    </div>
  );
}