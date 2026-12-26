import type { Token } from './token.type';

/** One palette. Its tokens are named by tone, such as `40`. */
export type ToneRow = { readonly title: string; readonly tones: Token[] };
