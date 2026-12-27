import { useEffect, type RefObject } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Traps keyboard focus inside an open dialog, marks sibling page landmarks inert,
 * moves initial focus inside the dialog, and restores focus to the trigger on close.
 */
export function useFocusTrap(
  active: boolean,
  containerRef: RefObject<HTMLElement | null>,
  initialFocusRef?: RefObject<HTMLElement | null>
): void {
  useEffect(() => {
    if (!active) return;

    const triggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    // Mark background page chrome inert so screen readers and Tab cannot escape.
    const inertTargets: HTMLElement[] = [];
    const rootChildren = Array.from(document.querySelectorAll('#root > div > header, #root > div > main, #root > div > footer, #root > div > a'));
    for (const node of rootChildren) {
      if (node instanceof HTMLElement && !node.hasAttribute('inert')) {
        node.setAttribute('inert', '');
        inertTargets.push(node);
      }
    }

    const focusInitial = () => {
      const target = initialFocusRef?.current;
      if (target) {
        target.focus();
        return;
      }
      const container = containerRef.current;
      if (!container) return;
      const focusables = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null
      );
      if (focusables[0]) {
        focusables[0].focus();
      } else {
        container.focus();
      }
    };

    const rafId = requestAnimationFrame(focusInitial);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const container = containerRef.current;
      if (!container) return;

      const focusables = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null
      );
      if (focusables.length === 0) {
        e.preventDefault();
        container.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;

      if (e.shiftKey) {
        if (current === first || !container.contains(current)) {
          e.preventDefault();
          last.focus();
        }
      } else if (current === last || !container.contains(current)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', handleKeyDown);
      for (const node of inertTargets) {
        node.removeAttribute('inert');
      }
      if (triggerEl && document.contains(triggerEl)) {
        triggerEl.focus();
      }
    };
  }, [active, containerRef, initialFocusRef]);
}
