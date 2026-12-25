/** Turns a word as it appears on a page into the key used to look it up. */
export const normalise = (word: string): string => word.trim().normalize('NFC').toLowerCase();
