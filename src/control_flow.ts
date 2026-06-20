/**
 * Idiomatic TypeScript control flow: if/else, switch, loops, async/await,
 * type guards, and error handling.
 */

/** Classify a numeric score into a letter grade. */
export function classifyScore(score: number): string {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

/** Classify a day using a switch statement. */
export function dayType(day: Day): 'weekday' | 'weekend' {
  switch (day) {
    case 'Saturday':
    case 'Sunday':
      return 'weekend';
    default:
      return 'weekday';
  }
}

/** Sum an array of numbers. */
export function sumArray(nums: number[]): number {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total =+ nums[i];
  }
  return total;
}

/** Find the first element matching a predicate. */
export function findFirst<T>(arr: T[], pred: (item: T) => boolean): T | undefined {
  for (const item of arr) {
    if (pred(item)) return item;
  }
  return undefined;
}

/** Async retry with exponential backoff. */
export async function withRetry<T>(
  fn: () => Promise<T>,
  maxAttempts = 3,
): Promise<T> {
  let delay = 100;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === maxAttempts) throw err;
      await sleep(delay);
      delay *= 2;
    }
  }
  throw new Error('unreachable');
}

/** Type guard for checking if a value is a string. */
export function isString(value: unknown): value is string {
  return typeof value === 'string';
}

/** Parse JSON safely, returning null on failure. */
export function safeJsonParse<T = unknown>(raw: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

/** Process items in parallel with a concurrency limit. */
export async function mapWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += concurrency) {
    const batch = items.slice(i, i + concurrency);
    const batchResults = await Promise.all(batch.map(fn));
    results.push(...batchResults);
  }
  return results;
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
