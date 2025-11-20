export const MODES = {
  CAFE: 'cafe',
  RESTAURANT: 'restaurant',
  CLUB: 'club',
} as const;

export type AppMode = typeof MODES[keyof typeof MODES] | null;
