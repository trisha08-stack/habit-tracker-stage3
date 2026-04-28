'use client';

import { useState } from 'react';
import { Habit } from '../../types/habit';
import { validateHabitName } from '../../lib/validators';

type Props = {
  onSave: (name: string, description: string) => void;
  onCancel: () => void;
  existing?: Habit;
};

export default function HabitForm({ onSave, onCancel, existing }: Props) {
  const [name, setName] = useState(existing?.name ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = validateHabitName(name);
    if (!result.valid) {
      setError(result.error);
      return;
    }
    setError(null);
    onSave(result.value, description.trim());
  }

  return (
    <form
      data-testid="habit-form"
      onSubmit={handleSubmit}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 mb-6"
    >
      {error && (
        <p className="text-red-400 text-sm mb-4 font-medium">
          {error}
        </p>
      )}

      <div className="space-y-4">
        <div>
          <label
            htmlFor="habit-name"
            className="block text-sm text-zinc-300 mb-1"
          >
            Habit Name
          </label>

          <input
            id="habit-name"
            data-testid="habit-name-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Drink Water"
            className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-slate-100 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500 transition"
          />
        </div>

        <div>
          <label
            htmlFor="habit-description"
            className="block text-sm text-zinc-300 mb-1"
          >
            Description
            <span className="text-zinc-500 font-normal"> (optional)</span>
          </label>

          <input
            id="habit-description"
            data-testid="habit-description-input"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. 8 glasses a day"
            className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-slate-100 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500 transition"
          />
        </div>

        <div>
          <label
            htmlFor="habit-frequency"
            className="block text-sm text-zinc-300 mb-1"
          >
            Frequency
          </label>

          <select
            id="habit-frequency"
            data-testid="habit-frequency-select"
            defaultValue="daily"
            className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-slate-100 text-sm focus:outline-none focus:border-emerald-500 transition"
          >
            <option value="daily">Daily</option>
          </select>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            data-testid="habit-save-button"
            className="flex-1 py-2.5 rounded-lg bg-emerald-500 text-black font-semibold text-sm hover:bg-emerald-400 active:scale-[0.98] transition"
          >
            Save
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-lg bg-zinc-800 text-zinc-300 font-semibold text-sm hover:bg-zinc-700 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}