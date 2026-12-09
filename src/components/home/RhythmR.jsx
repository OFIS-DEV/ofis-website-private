import useGsap from "../../hooks/useGsap";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { MONOGRAM_PATH } from "../brand/Logo";
import { MONOGRAM_VIEWBOX } from "../brand/logoPaths";

/*
 * "Ons andere geluid": one r, one beat.
 * As the closing section comes into view a single line draws the mirrored r in the
 * background, the fill arrives, and one outline leaves it once, like a note sounding.
 * Then it rests. About a second and a half, played once.
 * Unlike the opening of the page (filled, travelling in from the centre), this r is
 * drawn where it stands and dissolves towards the bottom, so it never sits behind the
 * list of supervisors.
 */
const [VX, VY, VW, VH] = MONOGRAM_VIEWBOX.split(" ").map(Number);
// The glyph made one unit tall, standing centred on the origin: position and height
// are then simply x, y and scale.
const NORMAL = `scale(${1 / VH}) translate(${-(VX + VW / 2)} ${-(VY + VH)})`;

export default function RhythmR({ className = "" }) {
  const scope = useGsap((root) => {
    const mark = root.querySelector("[data-mark]");
    const echo = root.querySelector("[data-echo]");
    const fill = root.querySelector("[data-fill]");
    const outline = root.querySelector("[data-outline]");

    // Out of the figure on a wide screen, inside it on a narrow one.
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const end = wide ? { x: 310, y: 880, h: 860 } : { x: 200, y: 432, h: 400 };
    const place = (el, h) => el.setAttribute("transform", `translate(${end.x} ${end.y}) scale(${h})`);
    place(mark, end.h);
    place(echo, end.h);
    // About 1.5px on screen whatever the size of the r.
    root.querySelectorAll("path[stroke]").forEach((p) => p.setAttribute("stroke-width", (1.5 * VH) / end.h));

    if (prefersReducedMotion()) {
      gsap.set(fill, { opacity: 1 });
      gsap.set(outline, { strokeDashoffset: 0, opacity: 0.45 });
      return;
    }

    const swell = { h: end.h };
    gsap
      .timeline({ scrollTrigger: { trigger: root, start: "top 80%", once: true } })
      .to(outline, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" })
      .to(fill, { opacity: 1, duration: 0.9, ease: "power1.out" }, 0.6)
      .to(outline, { opacity: 0.45, duration: 0.9, ease: "power1.out" }, "<")
      // The one beat.
      .fromTo(echo, { opacity: 0.32 }, { opacity: 0, duration: 1.4, ease: "power2.out", immediateRender: false }, 1.1)
      .to(swell, { h: end.h * 1.07, duration: 1.4, ease: "power2.out", onUpdate: () => place(echo, swell.h) }, "<");
  }, []);

  const glyph = { d: MONOGRAM_PATH, transform: NORMAL };

  return (
    <svg
      ref={scope}
      aria-hidden="true"
      viewBox="0 0 400 440"
      className={`overflow-visible ${className}`}
      fill="none"
    >
      <defs>
        <linearGradient id="rhythm-r-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#213C63" stopOpacity="0.75" />
          <stop offset="0.6" stopColor="#152A49" stopOpacity="0.35" />
          <stop offset="1" stopColor="#0A182D" stopOpacity="0" />
        </linearGradient>
        {/* Everything below the figure thins out, so nothing runs behind the text further down. */}
        <linearGradient id="rhythm-r-fade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="380" y2="640">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="rhythm-r-mask" maskUnits="userSpaceOnUse" x="-600" y="-600" width="1800" height="2200">
          <rect x="-600" y="-600" width="1800" height="2200" fill="url(#rhythm-r-fade)" />
        </mask>
      </defs>
      <g mask="url(#rhythm-r-mask)">
        <g data-echo style={{ opacity: 0 }}>
          <path {...glyph} stroke="#D49A92" />
        </g>
        <g data-mark>
          <path data-fill {...glyph} fill="url(#rhythm-r-fill)" style={{ opacity: 0 }} />
          <path
            data-outline
            {...glyph}
            stroke="#D49A92"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
          />
        </g>
      </g>
    </svg>
  );
}
