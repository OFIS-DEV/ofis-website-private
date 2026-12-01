import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

/*
 * A quiet trailing cursor: a small rosewood ring that eases after the pointer,
 * grows over links and buttons, and shows a short label when an element sets
 * data-cursor="Label". Only mounts on devices with a precise, hovering pointer
 * and never when the visitor asks for reduced motion.
 */
export default function Cursor() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState({ mode: "idle", label: "" });
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 42, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 520, damping: 42, mass: 0.6 });
  const last = useRef("idle");

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches && !reduceMotion);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduceMotion]);

  useEffect(() => {
    if (!enabled) return undefined;
    document.documentElement.classList.add("has-cursor");

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest("[data-cursor]");
      const interactive = target?.closest("a, button, [role='button'], summary, label");
      const field = target?.closest("input, textarea, select");
      let next = "idle";
      let label = "";
      if (field) next = "hidden";
      else if (labelled) {
        next = "label";
        label = labelled.getAttribute("data-cursor") || "";
      } else if (interactive) next = "link";
      const key = `${next}:${label}`;
      if (key !== last.current) {
        last.current = key;
        setState({ mode: next, label });
      }
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = state.mode === "label" ? 84 : state.mode === "link" ? 44 : 12;
  const filled = state.mode === "label";

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: size,
        height: size,
        opacity: visible && state.mode !== "hidden" ? 1 : 0,
        backgroundColor: filled ? "rgba(212,154,146,1)" : "rgba(212,154,146,0)",
      }}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    >
      <span
        className="block rounded-full"
        style={{
          position: "absolute",
          inset: 0,
          border: filled ? "none" : "1.5px solid #D49A92",
          borderRadius: "9999px",
          mixBlendMode: "normal",
        }}
      />
      {filled && (
        <span className="relative text-[12px] font-semibold text-midnight">{state.label}</span>
      )}
    </motion.div>
  );
}
