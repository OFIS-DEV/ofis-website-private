import {
  WORDMARK_PATHS,
  WORDMARK_VIEWBOX,
  MONOGRAM_VIEWBOX,
  LOGO_VIEWBOX,
  LOGO_WORDMARK,
  LOGO_TAGLINE,
} from "./logoPaths";
import {
  ANNIVERSARY_ONE,
  ANNIVERSARY_FIVE,
  ANNIVERSARY_WORD,
  ANNIVERSARY_RULE,
  ANNIVERSARY_VIEW,
} from "./anniversaryPaths";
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
 * The full logo: the wordmark with "private office | charity office" under it.
 * Pass title="" where a surrounding link or heading already names it.
 */
export function Logo({ className = "", title = "Orchestra Private Office | Charity Office", ...rest }) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <path d={LOGO_WORDMARK} fill="currentColor" />
      <path d={LOGO_TAGLINE} fill="currentColor" />
    </svg>
  );
}

/*
 * The "15 jaar" anniversary mark: numerals in the current text colour, rosewood rule.
 * With `outline` it also carries the rosewood line that draws the numerals in the home
 * page opening; that copy starts empty and is built up by the opening itself.
 */
export function AnniversaryMark({ className = "", title, outline = false, ...rest }) {
  const hidden = outline ? { opacity: 0 } : undefined;
  return (
    <svg
      viewBox={ANNIVERSARY_VIEW.join(" ")}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      {[ANNIVERSARY_ONE, ANNIVERSARY_FIVE].map((d) => (
        <path key={d} data-mark-fill d={d} fill="currentColor" style={hidden} />
      ))}
      <path data-mark-word d={ANNIVERSARY_WORD} fill="currentColor" fillRule="evenodd" style={hidden} />
      <line
        data-mark-rule
        x1={ANNIVERSARY_RULE.x1}
        x2={ANNIVERSARY_RULE.x2}
        y1={ANNIVERSARY_RULE.y}
        y2={ANNIVERSARY_RULE.y}
        stroke="#D49A92"
        strokeWidth={ANNIVERSARY_RULE.width}
        strokeLinecap="round"
        style={hidden}
      />
      {outline &&
        [ANNIVERSARY_ONE, ANNIVERSARY_FIVE].map((d) => (
          <path key={d} data-mark-outline d={d} fill="none" stroke="#D49A92" strokeLinejoin="round" />
        ))}
    </svg>
  );
}

/*
 * The anniversary lockup, as on the artwork: 15 jaar, a rosewood rule, the logo.
 * `landing` marks it as the place the home page opening flies its own lockup to; the
 * three parts are named so each can be met exactly.
 */
export function BrandLockup({ className = "", landing = false }) {
  return (
    <span
      className={`flex items-center gap-3 ${className}`}
      data-anniversary-slot={landing ? "" : undefined}
    >
      <AnniversaryMark data-lockup="mark" className="h-[44px] w-auto shrink-0" />
      {/* As on the artwork, rule and logo sit a little below the middle of the numerals.
          8px keeps the wordmark on the line it held when it stood alone. */}
      <span data-lockup="rule" aria-hidden="true" className="h-8 w-px shrink-0 translate-y-[8px] bg-rosewood" />
      <Logo data-lockup="logo" className="h-[38px] w-auto shrink-0 translate-y-[8px]" title="" />
    </span>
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
