import { WORDMARK_PATHS, WORDMARK_VIEWBOX, MONOGRAM_VIEWBOX } from "./logoPaths";
import useGsap from "../../hooks/useGsap";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

export function Wordmark({ className = "", title = "Orchestra" }) {
  return (
    <svg
      viewBox={WORDMARK_VIEWBOX}
      className={className}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      {WORDMARK_PATHS.map((d, i) => (
        <path key={i} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}

/*
 * The mirrored r behind every page header. It echoes the home page opening in a quieter
 * key: a rosewood line draws the letter, the fill arrives, and the line leaves again, so
 * at rest nothing but the soft shape sits behind the title. It drifts a little on scroll.
 * Pass draw={false} for a plain, still mark.
 */
export function Monogram({ className = "", title, draw = true, ...rest }) {
  const scope = useGsap((root) => {
    if (!draw || prefersReducedMotion()) return;
    const outline = root.querySelector("[data-outline]");
    const length = outline.getTotalLength();
    gsap
      .timeline({ delay: 0.15 })
      .set(outline, { strokeDasharray: length, strokeDashoffset: length, opacity: 1 })
      .to(outline, { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut" }, 0)
      .from("[data-fill]", { opacity: 0, duration: 1.1, ease: "power1.out" }, 0.9)
      .to(outline, { opacity: 0, duration: 0.9, ease: "power1.out" }, 1.6);
    const section = root.closest("section");
    if (section) {
      gsap.to(root, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      });
    }
  }, []);

  return (
    <svg
      ref={scope}
      viewBox={MONOGRAM_VIEWBOX}
      className={`overflow-visible ${className}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <path data-fill d={WORDMARK_PATHS[7]} fill="currentColor" />
      <path
        data-outline
        d={WORDMARK_PATHS[7]}
        fill="none"
        stroke="#D49A92"
        strokeWidth="0.16"
        style={{ opacity: 0 }}
      />
    </svg>
  );
}

export const MONOGRAM_PATH = WORDMARK_PATHS[7];
