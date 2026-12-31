/**
 * XP earned for completing a lesson: a base award plus a per-card bonus
 * for each graded card in the lesson.
 */
// The lessonXp helper awards 10 XP plus 5 XP for each graded card.
// The per-card bonus uses countGradedCards rather than the total card count.
// A lesson with no graded cards still earns the base award.
import { Lesson } from '@/types/content';
import { countGradedCards } from '@/utils/cards';

/** XP earned for completing a lesson. */
export function lessonXp(lesson: Lesson): number {
  return 10 + countGradedCards(lesson.cards) * 5;
}
