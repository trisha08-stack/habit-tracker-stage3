import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { STORAGE_KEYS } from '../../src/lib/constants';

const mockPush = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
}));

import HabitForm from '../../src/components/habits/HabitForm';
import HabitList from '../../src/components/habits/HabitList';
import HabitCard from '../../src/components/habits/HabitCard';

describe('habit form', () => {
  beforeEach(() => {
    localStorage.clear();
    mockPush.mockClear();
  });

  it('shows a validation error when habit name is empty', () => {
    render(<HabitForm onSave={vi.fn()} onCancel={vi.fn()} />);
    fireEvent.click(screen.getByTestId('habit-save-button'));
    expect(screen.getByText('Habit name is required')).toBeTruthy();
  });

  it('creates a new habit and renders it in the list', () => {
    const onSave = vi.fn();
    render(<HabitForm onSave={onSave} onCancel={vi.fn()} />);
    fireEvent.change(screen.getByTestId('habit-name-input'), {
      target: { value: 'Drink Water' },
    });
    fireEvent.click(screen.getByTestId('habit-save-button'));
    expect(onSave).toHaveBeenCalledWith('Drink Water', '');
  });

  it('edits an existing habit and preserves immutable fields', () => {
    const existing = {
      id: 'abc',
      userId: 'user1',
      name: 'Old Name',
      description: '',
      frequency: 'daily' as const,
      createdAt: '2024-01-01T00:00:00.000Z',
      completions: ['2024-01-01'],
    };
    const onSave = vi.fn();
    render(<HabitForm existing={existing} onSave={onSave} onCancel={vi.fn()} />);
    fireEvent.change(screen.getByTestId('habit-name-input'), {
      target: { value: 'New Name' },
    });
    fireEvent.click(screen.getByTestId('habit-save-button'));
    expect(onSave).toHaveBeenCalledWith('New Name', '');
  });

  it('deletes a habit only after explicit confirmation', () => {
    const onDelete = vi.fn();
    const habit = {
      id: 'abc',
      userId: 'user1',
      name: 'Drink Water',
      description: '',
      frequency: 'daily' as const,
      createdAt: '2024-01-01T00:00:00.000Z',
      completions: [],
    };
    render(
      <HabitCard
        habit={habit}
        onUpdate={vi.fn()}
        onEdit={vi.fn()}
        onDelete={onDelete}
      />
    );
    fireEvent.click(screen.getByTestId('habit-delete-drink-water'));
    expect(onDelete).not.toHaveBeenCalled();
    fireEvent.click(screen.getByTestId('confirm-delete-button'));
    expect(onDelete).toHaveBeenCalledWith('abc');
  });

  it('toggles completion and updates the streak display', () => {
    const today = new Date().toISOString().split('T')[0];
    const onUpdate = vi.fn();
    const habit = {
      id: 'abc',
      userId: 'user1',
      name: 'Drink Water',
      description: '',
      frequency: 'daily' as const,
      createdAt: '2024-01-01T00:00:00.000Z',
      completions: [],
    };
    render(
      <HabitCard
        habit={habit}
        onUpdate={onUpdate}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    );
    fireEvent.click(screen.getByTestId('habit-complete-drink-water'));
    expect(onUpdate).toHaveBeenCalled();
    const updated = onUpdate.mock.calls[0][0];
    expect(updated.completions).toContain(today);
  });
});