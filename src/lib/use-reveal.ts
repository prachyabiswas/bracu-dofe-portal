import { useCallback, useRef } from "react";

/**
 * On a phone the thing you open sits below the list you opened it from.
 * Call `reveal` after opening it, and it scrolls into view if it is out of sight.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const reveal = useCallback(() => {
    requestAnimationFrame(() => {
      const element = ref.current;
      if (element && element.getBoundingClientRect().top > window.innerHeight * 0.7) element.scrollIntoView();
    });
  }, []);
  return [ref, reveal] as const;
}
