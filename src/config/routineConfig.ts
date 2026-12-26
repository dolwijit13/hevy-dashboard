export interface RoutineConfig {
  id: string;
  name: string;
  shortName: string;
  description: string;
  cellBg: string;
  badgeClass: string;
  dotColor: string;
  textColor: string;
  hexFill: string;
  hexStroke: string;
}

export const ROUTINE_DEFINITIONS: Record<string, RoutineConfig> = {
  routine_a: {
    id: 'routine_a',
    name: 'Routine A',
    shortName: 'A',
    description: 'Chest, Arms & Abs',
    cellBg: 'bg-sky-500 border-sky-400/80',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    dotColor: 'bg-sky-500',
    textColor: 'text-sky-400',
    hexFill: '#0284c7',
    hexStroke: '#38bdf8',
  },
  routine_b: {
    id: 'routine_b',
    name: 'Routine B',
    shortName: 'B',
    description: 'Back & Legs / Pull',
    cellBg: 'bg-indigo-500 border-indigo-400/80',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    dotColor: 'bg-indigo-500',
    textColor: 'text-indigo-400',
    hexFill: '#4f46e5',
    hexStroke: '#818cf8',
  },
  routine_c: {
    id: 'routine_c',
    name: 'Routine C',
    shortName: 'C',
    description: 'Chest & Shoulders',
    cellBg: 'bg-amber-500 border-amber-400/80',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    dotColor: 'bg-amber-500',
    textColor: 'text-amber-400',
    hexFill: '#d97706',
    hexStroke: '#fbbf24',
  },
  routine_d: {
    id: 'routine_d',
    name: 'Routine D',
    shortName: 'D',
    description: 'Legs & Arms',
    cellBg: 'bg-rose-500 border-rose-400/80',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    dotColor: 'bg-rose-500',
    textColor: 'text-rose-400',
    hexFill: '#e11d48',
    hexStroke: '#fb7185',
  },
  routine_e: {
    id: 'routine_e',
    name: 'Routine E',
    shortName: 'E',
    description: 'Shoulders & Back',
    cellBg: 'bg-fuchsia-500 border-fuchsia-400/80',
    badgeClass: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30',
    dotColor: 'bg-fuchsia-500',
    textColor: 'text-fuchsia-400',
    hexFill: '#c026d3',
    hexStroke: '#e879f9',
  },
  routine_f: {
    id: 'routine_f',
    name: 'Routine F',
    shortName: 'F',
    description: 'Routine F',
    cellBg: 'bg-lime-500 border-lime-400/80',
    badgeClass: 'bg-lime-500/15 text-lime-300 border-lime-500/30',
    dotColor: 'bg-lime-500',
    textColor: 'text-lime-400',
    hexFill: '#84cc16',
    hexStroke: '#a3e635',
  },
  routine_g: {
    id: 'routine_g',
    name: 'Routine G',
    shortName: 'G',
    description: 'Routine G',
    cellBg: 'bg-yellow-500 border-yellow-400/80',
    badgeClass: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30',
    dotColor: 'bg-yellow-500',
    textColor: 'text-yellow-400',
    hexFill: '#eab308',
    hexStroke: '#facc15',
  },
  torso: {
    id: 'torso',
    name: 'Torso',
    shortName: 'Torso',
    description: 'Chest, Back & Shoulders',
    cellBg: 'bg-cyan-500 border-cyan-400/80',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    dotColor: 'bg-cyan-500',
    textColor: 'text-cyan-400',
    hexFill: '#06b6d4',
    hexStroke: '#22d3ee',
  },
  limbs: {
    id: 'limbs',
    name: 'Limbs',
    shortName: 'Limbs',
    description: 'Legs & Arms',
    cellBg: 'bg-purple-500 border-purple-400/80',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    dotColor: 'bg-purple-500',
    textColor: 'text-purple-400',
    hexFill: '#a855f7',
    hexStroke: '#c084fc',
  },
  full_body: {
    id: 'full_body',
    name: 'Full Body',
    shortName: 'Full',
    description: 'Full Body Session',
    cellBg: 'bg-teal-400 border-teal-300/80',
    badgeClass: 'bg-teal-400/15 text-teal-300 border-teal-400/30',
    dotColor: 'bg-teal-400',
    textColor: 'text-teal-300',
    hexFill: '#2dd4bf',
    hexStroke: '#5eead4',
  },
  anterior: {
    id: 'anterior',
    name: 'Anterior',
    shortName: 'Ant',
    description: 'Front Chain Focus',
    cellBg: 'bg-orange-400 border-orange-300/80',
    badgeClass: 'bg-orange-400/15 text-orange-300 border-orange-400/30',
    dotColor: 'bg-orange-400',
    textColor: 'text-orange-300',
    hexFill: '#fb923c',
    hexStroke: '#fdba74',
  },
  posterior: {
    id: 'posterior',
    name: 'Posterior',
    shortName: 'Post',
    description: 'Back Chain Focus',
    cellBg: 'bg-blue-400 border-blue-300/80',
    badgeClass: 'bg-blue-400/15 text-blue-300 border-blue-400/30',
    dotColor: 'bg-blue-400',
    textColor: 'text-blue-300',
    hexFill: '#60a5fa',
    hexStroke: '#93c5fd',
  },
  push: {
    id: 'push',
    name: 'Push',
    shortName: 'Push',
    description: 'Chest, Shoulders & Triceps',
    cellBg: 'bg-orange-500 border-orange-400/80',
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    dotColor: 'bg-orange-500',
    textColor: 'text-orange-400',
    hexFill: '#ea580c',
    hexStroke: '#fb923c',
  },
  pull: {
    id: 'pull',
    name: 'Pull',
    shortName: 'Pull',
    description: 'Back, Rear Delts & Biceps',
    cellBg: 'bg-blue-500 border-blue-400/80',
    badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    dotColor: 'bg-blue-500',
    textColor: 'text-blue-400',
    hexFill: '#2563eb',
    hexStroke: '#60a5fa',
  },
  legs: {
    id: 'legs',
    name: 'Legs',
    shortName: 'Legs',
    description: 'Quads, Hamstrings & Glutes',
    cellBg: 'bg-emerald-500 border-emerald-400/80',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    dotColor: 'bg-emerald-500',
    textColor: 'text-emerald-400',
    hexFill: '#059669',
    hexStroke: '#34d399',
  },
  upper: {
    id: 'upper',
    name: 'Upper',
    shortName: 'Upper',
    description: 'Upper Body',
    cellBg: 'bg-teal-500 border-teal-400/80',
    badgeClass: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
    dotColor: 'bg-teal-500',
    textColor: 'text-teal-400',
    hexFill: '#0d9488',
    hexStroke: '#2dd4bf',
  },
  chest: {
    id: 'chest',
    name: 'Chest',
    shortName: 'Chest',
    description: 'Chest Focus',
    cellBg: 'bg-red-500 border-red-400/80',
    badgeClass: 'bg-red-500/15 text-red-300 border-red-500/30',
    dotColor: 'bg-red-500',
    textColor: 'text-red-400',
    hexFill: '#dc2626',
    hexStroke: '#f87171',
  },
  back: {
    id: 'back',
    name: 'Back',
    shortName: 'Back',
    description: 'Back Focus',
    cellBg: 'bg-cyan-600 border-cyan-500/80',
    badgeClass: 'bg-cyan-600/15 text-cyan-300 border-cyan-600/30',
    dotColor: 'bg-cyan-600',
    textColor: 'text-cyan-400',
    hexFill: '#0891b2',
    hexStroke: '#22d3ee',
  },
  shoulders: {
    id: 'shoulders',
    name: 'Shoulders',
    shortName: 'Shoulders',
    description: 'Delts & Traps',
    cellBg: 'bg-violet-600 border-violet-500/80',
    badgeClass: 'bg-violet-600/15 text-violet-300 border-violet-600/30',
    dotColor: 'bg-violet-600',
    textColor: 'text-violet-400',
    hexFill: '#7c3aed',
    hexStroke: '#a78bfa',
  },
  arms: {
    id: 'arms',
    name: 'Arms',
    shortName: 'Arms',
    description: 'Biceps & Triceps',
    cellBg: 'bg-pink-600 border-pink-500/80',
    badgeClass: 'bg-pink-600/15 text-pink-300 border-pink-600/30',
    dotColor: 'bg-pink-600',
    textColor: 'text-pink-400',
    hexFill: '#db2777',
    hexStroke: '#f472b6',
  },
  core: {
    id: 'core',
    name: 'Core & Abs',
    shortName: 'Abs',
    description: 'Abdominals',
    cellBg: 'bg-emerald-600 border-emerald-500/80',
    badgeClass: 'bg-emerald-600/15 text-emerald-300 border-emerald-600/30',
    dotColor: 'bg-emerald-600',
    textColor: 'text-emerald-400',
    hexFill: '#059669',
    hexStroke: '#10b981',
  },
  cardio: {
    id: 'cardio',
    name: 'Cardio / Activity',
    shortName: 'Cardio',
    description: 'Walking, Night & Light Activity',
    cellBg: 'bg-slate-500 border-slate-400/80',
    badgeClass: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
    dotColor: 'bg-slate-500',
    textColor: 'text-slate-300',
    hexFill: '#64748b',
    hexStroke: '#94a3b8',
  },
  other: {
    id: 'other',
    name: 'Other',
    shortName: 'Other',
    description: 'Miscellaneous Session',
    cellBg: 'bg-zinc-600 border-zinc-500/80',
    badgeClass: 'bg-zinc-600/15 text-zinc-300 border-zinc-600/30',
    dotColor: 'bg-zinc-600',
    textColor: 'text-zinc-400',
    hexFill: '#52525b',
    hexStroke: '#71717a',
  },
};

type DynamicPaletteEntry = Pick<
  RoutineConfig,
  'cellBg' | 'badgeClass' | 'dotColor' | 'textColor' | 'hexFill' | 'hexStroke'
>;

// Complete static class strings are required so Tailwind v4 extracts every utility class.
const DYNAMIC_ROUTINE_PALETTE: DynamicPaletteEntry[] = [
  {
    cellBg: 'bg-cyan-500 border-cyan-400/80',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    dotColor: 'bg-cyan-500',
    textColor: 'text-cyan-400',
    hexFill: '#06b6d4',
    hexStroke: '#22d3ee',
  },
  {
    cellBg: 'bg-purple-500 border-purple-400/80',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    dotColor: 'bg-purple-500',
    textColor: 'text-purple-400',
    hexFill: '#a855f7',
    hexStroke: '#c084fc',
  },
  {
    cellBg: 'bg-orange-500 border-orange-400/80',
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    dotColor: 'bg-orange-500',
    textColor: 'text-orange-400',
    hexFill: '#ea580c',
    hexStroke: '#fb923c',
  },
  {
    cellBg: 'bg-emerald-500 border-emerald-400/80',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    dotColor: 'bg-emerald-500',
    textColor: 'text-emerald-400',
    hexFill: '#10b981',
    hexStroke: '#34d399',
  },
  {
    cellBg: 'bg-pink-500 border-pink-400/80',
    badgeClass: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
    dotColor: 'bg-pink-500',
    textColor: 'text-pink-400',
    hexFill: '#ec4899',
    hexStroke: '#f472b6',
  },
  {
    cellBg: 'bg-amber-500 border-amber-400/80',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    dotColor: 'bg-amber-500',
    textColor: 'text-amber-400',
    hexFill: '#f59e0b',
    hexStroke: '#fbbf24',
  },
  {
    cellBg: 'bg-sky-500 border-sky-400/80',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    dotColor: 'bg-sky-500',
    textColor: 'text-sky-400',
    hexFill: '#0ea5e9',
    hexStroke: '#38bdf8',
  },
  {
    cellBg: 'bg-rose-500 border-rose-400/80',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    dotColor: 'bg-rose-500',
    textColor: 'text-rose-400',
    hexFill: '#f43f5e',
    hexStroke: '#fb7185',
  },
  {
    cellBg: 'bg-lime-500 border-lime-400/80',
    badgeClass: 'bg-lime-500/15 text-lime-300 border-lime-500/30',
    dotColor: 'bg-lime-500',
    textColor: 'text-lime-400',
    hexFill: '#84cc16',
    hexStroke: '#a3e635',
  },
  {
    cellBg: 'bg-indigo-500 border-indigo-400/80',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    dotColor: 'bg-indigo-500',
    textColor: 'text-indigo-400',
    hexFill: '#6366f1',
    hexStroke: '#818cf8',
  },
  {
    cellBg: 'bg-teal-500 border-teal-400/80',
    badgeClass: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
    dotColor: 'bg-teal-500',
    textColor: 'text-teal-400',
    hexFill: '#14b8a6',
    hexStroke: '#2dd4bf',
  },
  {
    cellBg: 'bg-fuchsia-500 border-fuchsia-400/80',
    badgeClass: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30',
    dotColor: 'bg-fuchsia-500',
    textColor: 'text-fuchsia-400',
    hexFill: '#d946ef',
    hexStroke: '#e879f9',
  },
  {
    cellBg: 'bg-blue-500 border-blue-400/80',
    badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    dotColor: 'bg-blue-500',
    textColor: 'text-blue-400',
    hexFill: '#3b82f6',
    hexStroke: '#60a5fa',
  },
  {
    cellBg: 'bg-violet-500 border-violet-400/80',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    dotColor: 'bg-violet-500',
    textColor: 'text-violet-400',
    hexFill: '#8b5cf6',
    hexStroke: '#a78bfa',
  },
];

const GENERIC_WORKOUT_TITLES = new Set([
  '',
  'workout',
  'untitled',
  'quick workout',
  'custom workout',
]);

function fnv1aHash(str: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * Generates a deterministic, vibrant RoutineConfig for any future/custom routine title.
 */
export function createDynamicRoutine(rawTitle: string): RoutineConfig {
  let cleaned = rawTitle.trim();
  // Strip leading decorative symbols/emojis when followed by letters or numbers
  cleaned = cleaned.replace(/^[^\p{L}\p{N}]+(?=\p{L}|\p{N})/u, '');
  // Strip trailing parenthetical detail when there is a meaningful base name before "("
  const strippedParen = cleaned.replace(/\s*\([^)]*\)\s*$/, '').trim();
  if (strippedParen.length > 0) {
    cleaned = strippedParen;
  }
  cleaned = cleaned.replace(/\s+/g, ' ').trim();

  if (!cleaned) {
    return ROUTINE_DEFINITIONS.other;
  }

  const normalizedKey = cleaned.toLowerCase();
  const hash = fnv1aHash(normalizedKey);
  const slug = normalizedKey
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, '_')
    .replace(/^_+|_+$/g, '');
  const id = slug ? `custom_${slug}` : `custom_${hash.toString(36)}`;
  const palette = DYNAMIC_ROUTINE_PALETTE[hash % DYNAMIC_ROUTINE_PALETTE.length];

  const name = cleaned.length > 24 ? `${cleaned.slice(0, 23).trim()}…` : cleaned;
  const firstWord = cleaned.split(/\s+/)[0] || cleaned;
  const shortName =
    cleaned.length <= 10
      ? cleaned
      : firstWord.length <= 10
      ? firstWord
      : `${cleaned.slice(0, 9).trim()}…`;

  return {
    id,
    name,
    shortName,
    description: 'Custom Routine',
    ...palette,
  };
}

/**
 * Classifies a workout session title into a standard or dynamically generated RoutineConfig.
 */
export function getRoutineFromTitle(title?: string): RoutineConfig {
  const t = (title || '').trim();

  // 1. Empty or generic placeholder titles
  if (GENERIC_WORKOUT_TITLES.has(t.toLowerCase())) {
    return ROUTINE_DEFINITIONS.other;
  }

  // 2. Standard Alphabet Routines: A, B, C, D, E, F, G
  if (/^A(\b|\s|\()/i.test(t)) return ROUTINE_DEFINITIONS.routine_a;
  if (/^B(\b|\s|\()/i.test(t)) return ROUTINE_DEFINITIONS.routine_b;
  if (/^C(\b|\s|\()/i.test(t)) return ROUTINE_DEFINITIONS.routine_c;
  if (/^D(\b|\s|\()/i.test(t)) return ROUTINE_DEFINITIONS.routine_d;
  if (/^E(\b|\s|\()/i.test(t)) return ROUTINE_DEFINITIONS.routine_e;
  if (/^F(\b|\s|\()/i.test(t)) return ROUTINE_DEFINITIONS.routine_f;
  if (/^G(\b|\s|\()/i.test(t)) return ROUTINE_DEFINITIONS.routine_g;

  // 3. Torso / Limbs & Modern Splits (non-letter boundaries match Torso1, Torso_B, 🔥Torso, etc.)
  if (/(?:^|[^a-z])torso(?:$|[^a-z])/i.test(t)) return ROUTINE_DEFINITIONS.torso;
  if (/(?:^|[^a-z])limbs?(?:$|[^a-z])/i.test(t)) return ROUTINE_DEFINITIONS.limbs;
  if (/(?:^|[^a-z])(full[\s_-]?body|fbw)(?:$|[^a-z])/i.test(t)) return ROUTINE_DEFINITIONS.full_body;
  if (/(?:^|[^a-z])anterior(?:$|[^a-z])/i.test(t)) return ROUTINE_DEFINITIONS.anterior;
  if (/(?:^|[^a-z])posterior(?:$|[^a-z])/i.test(t)) return ROUTINE_DEFINITIONS.posterior;

  // 4. PPL & Upper/Lower (prefix first, then non-letter boundary fallback)
  if (/^Push/i.test(t)) return ROUTINE_DEFINITIONS.push;
  if (/^Pull/i.test(t)) return ROUTINE_DEFINITIONS.pull;
  if (/^(Legs|Lower)/i.test(t)) return ROUTINE_DEFINITIONS.legs;
  if (/^Upper/i.test(t)) return ROUTINE_DEFINITIONS.upper;

  if (/(?:^|[^a-z])push(?:$|[^a-z])/i.test(t)) return ROUTINE_DEFINITIONS.push;
  if (/(?:^|[^a-z])pull(?:$|[^a-z])/i.test(t)) return ROUTINE_DEFINITIONS.pull;
  if (/(?:^|[^a-z])(legs?|lower)(?:$|[^a-z])/i.test(t)) return ROUTINE_DEFINITIONS.legs;
  if (/(?:^|[^a-z])upper(?:$|[^a-z])/i.test(t)) return ROUTINE_DEFINITIONS.upper;

  // 5. Bro split & Muscle focus
  if (/^Chest/i.test(t)) return ROUTINE_DEFINITIONS.chest;
  if (/^Back/i.test(t)) return ROUTINE_DEFINITIONS.back;
  if (/^Shoulder/i.test(t)) return ROUTINE_DEFINITIONS.shoulders;
  if (/^Arm/i.test(t)) return ROUTINE_DEFINITIONS.arms;
  if (/^(Abs|Core)/i.test(t)) return ROUTINE_DEFINITIONS.core;

  // 6. Cardio, Walking & Time-based titles (after split matches so "Morning Torso" stays Torso)
  if (/Late night|Evening|Afternoon|Morning|Walking|Cardio|Run(ning)?|Cycling|Swim(ming)?|HIIT/i.test(t)) {
    return ROUTINE_DEFINITIONS.cardio;
  }

  // 7. Future / custom routines get a deterministic vibrant color instead of gray
  return createDynamicRoutine(t);
}

/**
 * Determine the primary routine for a day that may have multiple workout sessions.
 * Resistance training sessions with volume take priority over cardio/walking sessions.
 */
export function getPrimaryRoutineForDay(
  daySessions: { title: string; totalVolumeKg?: number }[],
  fallbackTitles: string[] = []
): RoutineConfig {
  if (daySessions.length === 0) {
    if (fallbackTitles.length > 0) {
      const nonCardio = fallbackTitles.find(
        (t) => getRoutineFromTitle(t).id !== 'cardio'
      );
      return getRoutineFromTitle(nonCardio || fallbackTitles[0]);
    }
    return ROUTINE_DEFINITIONS.other;
  }

  // Sort sessions to prioritize lifting over cardio, and highest volume first
  const sorted = [...daySessions].sort((a, b) => {
    const aVol = a.totalVolumeKg || 0;
    const bVol = b.totalVolumeKg || 0;
    const aIsCardio = aVol === 0 || getRoutineFromTitle(a.title).id === 'cardio';
    const bIsCardio = bVol === 0 || getRoutineFromTitle(b.title).id === 'cardio';

    if (!aIsCardio && bIsCardio) return -1;
    if (aIsCardio && !bIsCardio) return 1;
    return bVol - aVol;
  });

  return getRoutineFromTitle(sorted[0].title);
}
