"use client";

import { useEffect, useState } from "react";

/** True when the visitor has asked for reduced motion. Defaults to true on the
 *  server render so nothing animates before we can check. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}
