/**
 * Directional page slide — one shared vocabulary for "we are going back".
 *
 * A client-side route change in Next is a hard swap: the new page replaces the
 * old one in the same frame, so arriving anywhere via `router.push()` reads as
 * "nothing happened, the content just changed". That is worst on the one
 * journey the site repeats constantly — a research-group page back to the
 * index — where the hero, navbar and background all look identical on both
 * sides of the click.
 *
 * So the back link animates before it navigates:
 *
 *   1. the outgoing page shell plays `slide-out-right` (drifts right, fades);
 *   2. `markSlideEnter()` records that the *next* page should arrive from the
 *      left;
 *   3. `router.push()` swaps the routes;
 *   4. the incoming page picks the flag up on mount and plays `slide-in-left`.
 *
 * Both halves come from `tailwind.config.js`, so the timings live next to the
 * keyframes. The flag is module state rather than a query param on purpose:
 * it must not survive a refresh, and it must not leak into the URL.
 */

/** Duration of `animate-slide-out-right`; navigation fires when it ends. */
export const SLIDE_OUT_MS = 150;

/** The id the research-group page shell carries so the link can animate it. */
export const GROUP_PAGE_ID = 'research-group-page';

export type SlideDirection = 'from-left';

let pendingEnter: SlideDirection | null = null;

/** Arm the entrance animation for the page that is about to mount. */
export const markSlideEnter = (direction: SlideDirection = 'from-left'): void => {
  pendingEnter = direction;
};

/**
 * Read and clear the pending entrance. Called once from the destination
 * page's mount effect; a plain read (not a hook) so it cannot re-fire on a
 * re-render.
 */
export const takeSlideEnter = (): SlideDirection | null => {
  const value = pendingEnter;
  pendingEnter = null;
  return value;
};

/**
 * Respect the OS setting. When motion is reduced we navigate immediately and
 * no animation class is ever applied.
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};
