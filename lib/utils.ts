import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function secondsToTimecode(seconds: number) {
  const date = new Date(seconds * 1000);
  return date.toISOString().substring(11, 19);
}
