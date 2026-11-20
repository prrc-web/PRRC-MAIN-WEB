import React, { useCallback, useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  GROUP_PAGE_ID,
  SLIDE_OUT_MS,
  markSlideEnter,
  prefersReducedMotion,
} from '../../lib/pageSlide';

interface SlideBackLinkProps {
  href: string;
  /** The element that plays the exit animation — the page shell, not the link. */
  targetId?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * A back link that slides the page it leaves to the right before navigating.
 *
 * Deliberately a plain `<a>` + `router.push()` rather than `next/link`: the
 * click has to be deferred until the exit animation ends, and letting `Link`
 * navigate as well would fire two pushes. The href stays real, so middle-click
 * and "open in new tab" still work — those bypass the handler entirely.
 * Prefetch is done by hand to make up for what `Link` would have done, so the
 * destination is already in the client cache when the push lands.
 */
const SlideBackLink = ({
  href,
  targetId = GROUP_PAGE_ID,
  className,
  children,
}: SlideBackLinkProps) => {
  const router = useRouter();

  useEffect(() => {
    void router.prefetch(href);
  }, [router, href]);

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      // Modified clicks and non-primary buttons keep the browser's behaviour.
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();

      const shell = document.getElementById(targetId);

      if (!shell || prefersReducedMotion()) {
        void router.push(href);
        return;
      }

      // Play the exit, then swap routes. 150ms — the animation is the only
      // thing between the click and the new page, so it must stay short.
      shell.classList.add('animate-slide-out-right');
      window.setTimeout(() => {
        markSlideEnter('from-left');
        void router.push(href);
      }, SLIDE_OUT_MS);
    },
    [router, href, targetId],
  );

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
};

export default SlideBackLink;
