/** True when the visitor's system asks for less motion. */
export const motionPaused = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
