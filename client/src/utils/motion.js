// Shared framer-motion presets.
// Every helper returns an empty props object when the user prefers reduced
// motion, so the element simply renders in its final state.

import { useCallback } from "react";
import { useReducedMotion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];
export const VIEWPORT = { once: true, amount: 0.2 };

// Animate as soon as the element mounts (used above the fold).
export function useEnter() {
  const reduce = useReducedMotion();
  return useCallback(
    (delay = 0, y = 24) =>
      reduce
        ? {}
        : {
            initial: { opacity: 0, y },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay, ease: EASE },
          },
    [reduce],
  );
}

// Animate when scrolled into view (used for page sections).
export function useReveal() {
  const reduce = useReducedMotion();
  return useCallback(
    (delay = 0, y = 28) =>
      reduce
        ? {}
        : {
            initial: { opacity: 0, y },
            whileInView: { opacity: 1, y: 0 },
            viewport: VIEWPORT,
            transition: { duration: 0.55, delay, ease: EASE },
          },
    [reduce],
  );
}

// Fade only — for full-page wrappers where a vertical shift would jump.
export function useFade() {
  const reduce = useReducedMotion();
  return useCallback(
    (duration = 0.4) =>
      reduce
        ? {}
        : {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration },
          },
    [reduce],
  );
}
