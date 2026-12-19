export const THEMES = ['dark', 'light', 'contrast'] as const;

export type Theme = (typeof THEMES)[number];

export function normalizeTheme(value: unknown): Theme {
  return typeof value === 'string' && (THEMES as readonly string[]).includes(value)
    ? (value as Theme)
    : 'dark';
}

export function cycleTheme(current: string): string {
  const idx = THEMES.indexOf(current as Theme);
  if (idx === -1) return 'dark';
  return THEMES[(idx + 1) % THEMES.length];
}

export function applyTheme(theme: string): Theme {
  const next = normalizeTheme(theme);
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
  return next;
}

export function initTheme(): string {
  const stored = localStorage.getItem('theme');
  const theme = normalizeTheme(stored);
  applyTheme(theme);
  return theme;
}
