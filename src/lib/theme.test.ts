import { describe, it, expect, beforeEach, vi } from 'vitest';
import { cycleTheme, applyTheme, initTheme, normalizeTheme, THEMES } from './theme';

describe('THEMES', () => {
  it('contains dark, light, contrast', () => {
    expect(THEMES).toEqual(['dark', 'light', 'contrast']);
  });
});

describe('normalizeTheme', () => {
  it('keeps valid themes', () => {
    expect(normalizeTheme('dark')).toBe('dark');
    expect(normalizeTheme('light')).toBe('light');
    expect(normalizeTheme('contrast')).toBe('contrast');
  });

  it('maps invalid values to dark', () => {
    expect(normalizeTheme('')).toBe('dark');
    expect(normalizeTheme('system')).toBe('dark');
    expect(normalizeTheme(null)).toBe('dark');
    expect(normalizeTheme(undefined)).toBe('dark');
  });
});

describe('cycleTheme', () => {
  it('cycles dark -> light', () => {
    expect(cycleTheme('dark')).toBe('light');
  });

  it('cycles light -> contrast', () => {
    expect(cycleTheme('light')).toBe('contrast');
  });

  it('cycles contrast -> dark', () => {
    expect(cycleTheme('contrast')).toBe('dark');
  });

  it('defaults to dark for unknown theme', () => {
    expect(cycleTheme('unknown')).toBe('dark');
  });
});

describe('applyTheme', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme');
    localStorage.clear();
  });

  it('sets data-theme attribute on html element', () => {
    applyTheme('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('writes theme to localStorage', () => {
    applyTheme('contrast');
    expect(localStorage.getItem('theme')).toBe('contrast');
  });

  it('returns the applied normalized theme', () => {
    expect(applyTheme('light')).toBe('light');
    expect(applyTheme('bogus')).toBe('dark');
  });

  it('normalizes invalid themes to dark', () => {
    applyTheme('bogus');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('dispatches themechange with the normalized theme detail', () => {
    const listener = vi.fn();
    document.addEventListener('themechange', listener);
    applyTheme('contrast');
    expect(listener).toHaveBeenCalledTimes(1);
    expect((listener.mock.calls[0][0] as CustomEvent).detail).toEqual({ theme: 'contrast' });
    document.removeEventListener('themechange', listener);
  });
});

describe('initTheme', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme');
    localStorage.clear();
  });

  it('returns stored theme and applies it', () => {
    localStorage.setItem('theme', 'light');
    const result = initTheme();
    expect(result).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('defaults to dark when no stored theme', () => {
    const result = initTheme();
    expect(result).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('normalizes invalid stored theme to dark', () => {
    localStorage.setItem('theme', 'invalid-theme');
    const result = initTheme();
    expect(result).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });
});
