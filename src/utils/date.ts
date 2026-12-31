// Date formatting helpers for lesson scheduling.
/**
 * Small date helpers: local day keys (YYYY-MM-DD), day arithmetic, and a
 * time-of-day greeting used across the app.
 */
// Uses local calendar dates and rounds elapsed time to whole days.
// The greeting helper is based on the local time of day.
/** Returns a local YYYY-MM-DD key for a given date (defaults to now). */
export function dayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Returns a new date offset by n days, leaving the input unchanged. */
export function addDays(d: Date, n: number): Date {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + n);
  return copy;
}

/** Whole-day difference between two YYYY-MM-DD keys (a - b). */
export function daysBetween(aKey: string, bKey: string): number {
  const a = new Date(aKey + 'T00:00:00');
  const b = new Date(bKey + 'T00:00:00');
  return Math.round((a.getTime() - b.getTime()) / 86_400_000);
}

export function greeting(d: Date = new Date()): string {
  const h = d.getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}
