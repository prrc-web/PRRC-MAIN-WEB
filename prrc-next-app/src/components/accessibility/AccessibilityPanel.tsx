import React, { useCallback, useEffect, useId, useRef, useState } from 'react';

import {
  DEFAULT_PREFS,
  TEXT_SCALES,
  applyPrefs,
  readPrefs,
  writePrefs,
  type A11yPrefs,
  type ThemePreference,
} from '../../lib/a11yPrefs';

const THEME_OPTIONS: ReadonlyArray<{ value: ThemePreference; label: string }> = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const controlClass =
  'rounded-md px-2 py-1.5 text-sm font-medium transition-colors ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-cloudCircuit';

/**
 * Floating, site-wide accessibility panel (mounted in pages/_app.tsx).
 *
 * Preferences are applied to <html> by lib/a11yPrefs.ts, stored in
 * localStorage, and re-applied before first paint by the inline script in
 * pages/_document.tsx, so a reload never flashes the wrong theme or text size.
 *
 * Keyboard: Alt+Shift+A toggles the panel, Escape closes it and returns focus
 * to the trigger.
 */
export default function AccessibilityPanel() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(DEFAULT_PREFS);
  const [announcement, setAnnouncement] = useState('');

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // Mirrors `open` for listeners registered once, outside the render cycle.
  const openRef = useRef(false);
  openRef.current = open;

  const panelId = useId();

  // The pre-paint script has already applied the stored values; read them back
  // so the controls show the real state. Done after mount to keep the server
  // and client markup identical.
  useEffect(() => {
    const stored = readPrefs();
    setPrefs(stored);
    applyPrefs(stored);
  }, []);

  const setPanelOpen = useCallback((next: boolean) => {
    setOpen(next);
    if (!next) {
      // Escape and the close button both hand focus back to the trigger.
      triggerRef.current?.focus();
    }
  }, []);

  // Move focus into the dialog when it opens, so a screen reader announces it.
  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  // Alt+Shift+A — the shortcut advertised through aria-keyshortcuts.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.altKey || !event.shiftKey || event.ctrlKey || event.metaKey) return;
      if (event.code !== 'KeyA' && event.key.toLowerCase() !== 'a') return;

      event.preventDefault();
      setPanelOpen(!openRef.current);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setPanelOpen]);

  // Escape closes the panel, wherever focus currently sits.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      event.preventDefault();
      setPanelOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, setPanelOpen]);

  const update = (patch: Partial<A11yPrefs>, message: string) => {
    const next: A11yPrefs = { ...prefs, ...patch };

    setPrefs(next);
    applyPrefs(next);
    writePrefs(next);
    setAnnouncement(message);
  };

  const selectTheme = (theme: ThemePreference) => {
    const label = THEME_OPTIONS.find((option) => option.value === theme)?.label ?? theme;
    update({ theme }, `Theme set to ${label}.`);
  };

  const toggleReduceMotion = (reduceMotion: boolean) => {
    update({ reduceMotion }, reduceMotion ? 'Reduced motion on.' : 'Reduced motion off.');
  };

  const stepTextScale = (direction: 1 | -1) => {
    const index = TEXT_SCALES.indexOf(prefs.textScale);
    const nextIndex = Math.min(Math.max(index + direction, 0), TEXT_SCALES.length - 1);
    const textScale = TEXT_SCALES[nextIndex];

    if (textScale === prefs.textScale) return;
    update({ textScale }, `Text size ${textScale} percent.`);
  };

  const scaleIndex = TEXT_SCALES.indexOf(prefs.textScale);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setPanelOpen(!openRef.current)}
        aria-label="Accessibility settings"
        aria-keyshortcuts="Alt+Shift+A"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        className="fixed bottom-5 right-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-whiteSands/70 bg-quantumBlue text-white shadow-lg transition-colors hover:bg-quantumBlue/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cloudCircuit">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false">
          <circle cx="12" cy="4.5" r="1.9" fill="currentColor" stroke="none" />
          <path d="M4.5 8.2l7.5 1.6 7.5-1.6" />
          <path d="M12 9.8v4.4" />
          <path d="M12 14.2L8.7 20.4" />
          <path d="M12 14.2l3.3 6.2" />
        </svg>
      </button>

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label="Accessibility Settings"
          aria-modal="false"
          tabIndex={-1}
          className="fixed bottom-20 right-5 z-[60] max-h-[calc(100vh-7rem)] w-80 max-w-[calc(100vw-2.5rem)] overflow-y-auto rounded-xl border border-cloudCircuit/60 bg-oreBlue p-5 text-whiteSands shadow-2xl outline-none [color-scheme:dark]">
          <div className="flex items-start justify-between gap-4">
            <h2 className="type-header text-lg text-whiteSands">
              Accessibility settings
            </h2>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              aria-label="Close accessibility settings"
              className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-cloudCircuit/60 text-cloudCircuit transition-colors hover:border-whiteSands hover:text-whiteSands focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cloudCircuit">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <fieldset className="mt-6 border-0 p-0">
            <legend className="type-title text-xs tracking-widest text-cloudCircuit">Theme</legend>
            <div className="mt-2 grid grid-cols-3 gap-1 rounded-lg border border-cloudCircuit/60 p-1">
              {THEME_OPTIONS.map((option) => {
                const isActive = prefs.theme === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectTheme(option.value)}
                    className={[
                      controlClass,
                      isActive
                        ? 'bg-quantumBlue text-white'
                        : 'text-cloudCircuit hover:bg-whiteSands/10 hover:text-whiteSands',
                    ].join(' ')}>
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-5 border-0 p-0">
            <legend className="type-title text-xs tracking-widest text-cloudCircuit">Text size</legend>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepTextScale(-1)}
                disabled={scaleIndex <= 0}
                aria-label="Decrease text size"
                className={`${controlClass} h-10 w-14 border border-cloudCircuit/60 text-base text-whiteSands hover:bg-whiteSands/10 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent`}>
                A−
              </button>
              <span aria-hidden="true" className="min-w-[4.5rem] text-center text-sm text-cloudCircuit">
                {prefs.textScale}%
              </span>
              <button
                type="button"
                onClick={() => stepTextScale(1)}
                disabled={scaleIndex >= TEXT_SCALES.length - 1}
                aria-label="Increase text size"
                className={`${controlClass} h-10 w-14 border border-cloudCircuit/60 text-base text-whiteSands hover:bg-whiteSands/10 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent`}>
                A+
              </button>
            </div>
          </fieldset>

          <label className="mt-5 flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-cloudCircuit/60 p-3">
            <span className="type-subheader text-sm text-whiteSands">Reduce motion</span>
            <input
              type="checkbox"
              checked={prefs.reduceMotion}
              onChange={(event) => toggleReduceMotion(event.target.checked)}
              className="h-5 w-5 shrink-0 cursor-pointer accent-quantumBlue"
            />
          </label>

          <p className="mt-4 text-xs leading-relaxed text-cloudCircuit">
            Light theme is still being built, so some sections stay dark for now. Settings are saved
            on this device.
          </p>
        </div>
      )}

      {/* Announces every change without interrupting; visually hidden. */}
      <p aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
