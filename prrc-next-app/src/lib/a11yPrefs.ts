/**
 * Accessibility preferences — single source of truth for the floating panel
 * (components/accessibility/AccessibilityPanel.tsx) and the pre-paint script
 * that applies the stored values before first render (pages/_document.tsx).
 *
 * Stored shape, JSON under A11Y_STORAGE_KEY:
 *   { theme: 'system' | 'light' | 'dark', reduceMotion: boolean, textScale: 100 }
 *
 * Written onto <html>:
 *   data-theme             'dark' | 'light'  — resolved theme; CSS keys off this
 *   data-theme-preference  'system' | 'light' | 'dark' — what the user picked
 *   data-reduce-motion     'true' only when reduced motion is on
 *   --base-font-size       87.5% | 100% | 112.5% | 125%
 *
 * Every page scales because Tailwind's type scale is rem-based and globals.css
 * sizes the root element from --base-font-size.
 */

export const A11Y_STORAGE_KEY = 'prrc.a11y.preferences';

/** Steps the A− / A+ buttons cycle through, as a percentage of 16px. */
export const TEXT_SCALES = [87.5, 100, 112.5, 125] as const;

export type TextScale = (typeof TEXT_SCALES)[number];
export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

export interface A11yPrefs {
  theme: ThemePreference;
  reduceMotion: boolean;
  textScale: TextScale;
}

export const DEFAULT_PREFS: A11yPrefs = {
  theme: 'system',
  reduceMotion: false,
  textScale: 100,
};

/**
 * What "System" resolves to *today*.
 *
 * The light palette is only seeded (--color-bg-primary / --color-text-primary);
 * most surfaces still hard-code dark brand tokens, so following a light-mode OS
 * would drop those visitors onto a half-styled page. Until the light pass lands,
 * System means dark — the stored preference is still 'system', so nothing about
 * the user's choice changes later. Swap this for a prefers-color-scheme query
 * (and mirror it in PREPAINT_SCRIPT, which interpolates this constant).
 */
export const SYSTEM_THEME_FALLBACK: ResolvedTheme = 'dark';

const THEMES: ThemePreference[] = ['system', 'light', 'dark'];

function isTextScale(value: unknown): value is TextScale {
  return TEXT_SCALES.includes(value as TextScale);
}

/** Coerces anything read back from localStorage into a complete, valid object. */
export function normalizePrefs(raw: unknown): A11yPrefs {
  const source = (typeof raw === 'object' && raw !== null ? raw : {}) as Partial<A11yPrefs>;

  return {
    theme: THEMES.includes(source.theme as ThemePreference)
      ? (source.theme as ThemePreference)
      : DEFAULT_PREFS.theme,
    reduceMotion: source.reduceMotion === true,
    textScale: isTextScale(source.textScale) ? source.textScale : DEFAULT_PREFS.textScale,
  };
}

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference === 'light' || preference === 'dark') return preference;
  return SYSTEM_THEME_FALLBACK;
}

export function readPrefs(): A11yPrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS;

  try {
    const stored = window.localStorage.getItem(A11Y_STORAGE_KEY);
    return normalizePrefs(stored ? JSON.parse(stored) : null);
  } catch {
    // Private mode, quota, corrupt JSON — fall back to the defaults rather than
    // breaking the page.
    return DEFAULT_PREFS;
  }
}

export function writePrefs(prefs: A11yPrefs): void {
  try {
    window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    /* storage unavailable: settings apply for this page view only */
  }
}

/** Pushes a preference set onto <html>. Safe to call repeatedly. */
export function applyPrefs(prefs: A11yPrefs): void {
  const root = document.documentElement;

  root.setAttribute('data-theme', resolveTheme(prefs.theme));
  root.setAttribute('data-theme-preference', prefs.theme);

  if (prefs.reduceMotion) {
    root.setAttribute('data-reduce-motion', 'true');
  } else {
    root.removeAttribute('data-reduce-motion');
  }

  root.style.setProperty('--base-font-size', `${prefs.textScale}%`);
}

/**
 * Inline, dependency-free copy of the apply logic for the <head>.
 *
 * It has to run before the first paint and before React hydrates, so it cannot
 * import anything: the key, the scale steps and the System fallback are
 * interpolated from the constants above to keep the two in step.
 */
export const PREPAINT_SCRIPT = `(function(){try{
var KEY=${JSON.stringify(A11Y_STORAGE_KEY)};
var SCALES=${JSON.stringify(TEXT_SCALES)};
var root=document.documentElement;
var raw=null;
try{raw=JSON.parse(window.localStorage.getItem(KEY)||'null')}catch(e){}
var prefs=(raw&&typeof raw==='object')?raw:{};
var pref=(prefs.theme==='light'||prefs.theme==='dark')?prefs.theme:'system';
root.setAttribute('data-theme',pref==='system'?${JSON.stringify(SYSTEM_THEME_FALLBACK)}:pref);
root.setAttribute('data-theme-preference',pref);
if(prefs.reduceMotion===true){root.setAttribute('data-reduce-motion','true')}
var scale=SCALES.indexOf(prefs.textScale)>-1?prefs.textScale:100;
root.style.setProperty('--base-font-size',scale+'%');
}catch(e){}})();`;
