import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

/*
 * Runs a GSAP setup function scoped to a container ref and reverts every tween
 * and ScrollTrigger it created on unmount or when deps change (route changes,
 * language switch). Equivalent to @gsap/react's useGSAP without the extra dependency.
 */
export default function useGsap(setup, deps = []) {
  const scope = useRef(null);
  useLayoutEffect(() => {
    if (!scope.current) return undefined;
    const ctx = gsap.context(() => setup(scope.current), scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return scope;
}
