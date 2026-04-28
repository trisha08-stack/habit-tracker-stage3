export function calculateCurrentStreak(
  completions: string[],
  today?: string
): number {
  const todayDate = today ?? new Date().toISOString().split('T')[0];

  const unique = Array.from(new Set(completions)).sort(
    (a, b) => new Date(a).getTime() - new Date(b).getTime()
  );

  if (!unique.includes(todayDate)) return 0;

  let streak = 0;
  let current = new Date(todayDate);

  while (true) {
    const dateStr = current.toISOString().split('T')[0];

    if (!unique.includes(dateStr)) break;

    streak++;
    current.setUTCDate(current.getUTCDate() - 1);
  }

  return streak;
}