import { getTeam } from "../../data/team";
import { Link } from "react-router";
import { useLanguage } from "../../context/LanguageContext";
import useGsap from "../../hooks/useGsap";
import { gsap, SplitText, prefersReducedMotion } from "../../lib/gsap";
import { MONOGRAM_PATH } from "../brand/Logo";
import { MONOGRAM_VIEWBOX } from "../brand/logoPaths";
import { Container } from "./Shell";

/*
 * Opening screen. One orchestrated sequence:
 *   1. on the first visit of a page load the mirrored r is the loading screen: it is drawn
 *      small in the middle of an otherwise empty midnight stage, fills, then grows and
 *      travels to its place at the right edge. Any click, key or scroll hurries it along.
 *      On later visits (coming back from another page) it is simply drawn in place.
 *   2. the headline rises line by line out of a mask
 *   3. supporting copy, actions and facts settle in
 * On scroll the r drifts up and turns slightly while the copy recedes.
 *
 * Legibility: once in place the r is veiled towards its left side, where the copy runs,
 * and its outline is turned down, so no line or hard edge cuts through the text.
 */
// In the monogram's own units (78 tall): about 1.5px at the size it is drawn.
const OUTLINE_WIDTH = 0.12;
// The veil mask covers the glyph plus a margin, so the outline is never clipped.
const [VB_X, VB_Y, VB_W, VB_H] = MONOGRAM_VIEWBOX.split(" ").map(Number);
// The staged opening plays once per page load, not on every return to the home page.
let openingPlayed = false;

export default function Hero() {
  const { t, language } = useLanguage();

  const [line1, ...rest] = t("home", "heroTitle").split(/(?<=\.)\s+/);
  const line2 = rest.join(" ");

  const faces = getTeam(language).filter((m) => m.photo).slice(0, 4);
  const facts = [
    { value: "2012", label: t("home", "statsFoundedLabel") },
    { value: "25+", label: t("home", "statsSpecialistsLabel"), team: true },
    { value: "24/7", label: t("home", "statsMyOrchestraLabel") },
    { value: "5", label: t("home", "statsRegulatorsLabel") },
  ];

  const scope = useGsap((root) => {
    const outline = root.querySelector("[data-r-outline]");
    const fill = root.querySelector("[data-r-fill]");
    const glyph = root.querySelector("[data-r]");
    const stage = root.querySelector("[data-r-stage]");
    const veil = root.querySelectorAll("[data-r-veil]");
    const html = document.documentElement;

    // Where the r comes to rest. On a phone it sits behind running text, so it is quieter still.
    const phone = window.matchMedia("(max-width: 639px)").matches;
    const settle = phone
      ? { veil: 0.05, outline: 0, body: 0.5 }
      : { veil: 0.12, outline: 0.5, body: 1 };
    const body = root.querySelector("[data-r-body]");

    if (prefersReducedMotion()) {
      gsap.set(fill, { opacity: 1 });
      gsap.set(outline, { opacity: settle.outline });
      gsap.set(body, { opacity: settle.body });
      gsap.set(veil, { attr: { "stop-opacity": settle.veil } });
      return;
    }

    const length = outline.getTotalLength();
    const split = new SplitText(root.querySelectorAll("[data-headline]"), {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
    });

    const staged = !openingPlayed && window.scrollY < 40;
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.set(outline, { strokeDasharray: length, strokeDashoffset: length });

    let copyAt = 0.5; // when the headline starts to rise
    const finishOpening = () => {
      html.classList.remove("intro-running");
      window.dispatchEvent(new Event("orchestra:intro-done"));
    };
    const hurry = () => tl.timeScale(5);
    const hurryOn = ["pointerdown", "keydown", "wheel", "touchstart"];

    if (staged) {
      // Measure the r at rest, then start it small and centred in the window.
      const box = stage.getBoundingClientRect();
      const scale = Math.min(window.innerHeight * 0.26, 240) / box.height;
      const x = window.innerWidth / 2 - (box.left + box.width / 2);
      const y = window.innerHeight / 2 - (box.top + box.height / 2);
      html.classList.add("intro-running");
      hurryOn.forEach((type) => window.addEventListener(type, hurry, { passive: true, once: true }));

      tl.set(stage, { x, y, scale, transformOrigin: "50% 50%" })
        // Keep the line about 1.5px on screen while the glyph is small.
        .set(outline, { attr: { "stroke-width": OUTLINE_WIDTH / scale } })
        // StrictMode mounts twice in development; only count an opening that really ran.
        .call(() => { openingPlayed = true; }, null, 0.3)
        .to(outline, { strokeDashoffset: 0, duration: 1.25, ease: "power2.inOut" }, 0.15)
        .to(fill, { opacity: 1, duration: 0.8, ease: "power1.out" }, 0.95)
        .addLabel("travel", 1.5)
        .to(stage, { x: 0, y: 0, scale: 1, duration: 1.5, ease: "expo.inOut" }, "travel")
        .to(
          outline,
          { attr: { "stroke-width": OUTLINE_WIDTH }, opacity: settle.outline, duration: 1.5, ease: "expo.inOut" },
          "travel"
        )
        .to(body, { opacity: settle.body, duration: 1, ease: "power2.inOut" }, "travel+=0.45")
        .to(veil, { attr: { "stop-opacity": settle.veil }, duration: 1, ease: "power2.inOut" }, "travel+=0.45")
        .call(finishOpening, null, "travel+=0.8");
      copyAt = 2.25;
    } else {
      openingPlayed = true;
      gsap.set(veil, { attr: { "stop-opacity": settle.veil } });
      gsap.set(body, { opacity: settle.body });
      tl.to(outline, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" })
        .to(fill, { opacity: 1, duration: 1.4, ease: "power1.out" }, "-=0.7")
        .to(outline, { opacity: settle.outline, duration: 1.2 }, "<");
    }

    tl.from(split.lines, { yPercent: 110, duration: 1.3, stagger: 0.12 }, copyAt)
      .from("[data-hero-fade]", { y: 18, opacity: 0, duration: 1, stagger: 0.08 }, copyAt + 0.6)
      .from("[data-fact]", { y: 14, opacity: 0, duration: 0.9, stagger: 0.06 }, copyAt + 1);

    gsap.to(glyph, {
      yPercent: -18,
      rotate: -4,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to("[data-hero-copy]", {
      yPercent: -12,
      opacity: 0.15,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
    });

    // The r leans a few pixels toward the pointer: enough to feel alive, not enough to distract.
    const wrap = root.querySelector("[data-r-wrap]");
    const toX = gsap.quickTo(wrap, "x", { duration: 1.4, ease: "power3.out" });
    const toY = gsap.quickTo(wrap, "y", { duration: 1.4, ease: "power3.out" });
    const onMove = (e) => {
      toX((e.clientX / window.innerWidth - 0.5) * -28);
      toY((e.clientY / window.innerHeight - 0.5) * -18);
    };
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine) root.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      root.removeEventListener("pointermove", onMove);
      hurryOn.forEach((type) => window.removeEventListener(type, hurry));
      if (html.classList.contains("intro-running")) finishOpening();
      split.revert();
    };
  }, [language]);

  return (
    <section
      ref={scope}
      className="grain warm-glow relative min-h-[100svh] overflow-hidden bg-midnight text-white"
    >
      {/* Atmosphere: warm light rising from the lower left, a cooler lift behind the r,
          and fine rings spreading from that warm corner. The r stays clear. All decorative. */}
      <div aria-hidden="true" className="hero-light pointer-events-none absolute inset-0" />
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        className="hero-rings pointer-events-none absolute bottom-[-75vh] left-[-75vh] h-[150vh] w-[150vh]"
        fill="none"
      >
        {Array.from({ length: 11 }, (_, k) => (
          <circle
            key={k}
            cx="500"
            cy="500"
            r={110 + k * 38}
            stroke={k % 3 === 0 ? "#D49A92" : "#6F8FBA"}
            strokeOpacity={k % 3 === 0 ? 0.3 : 0.2}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {/* The mirrored r: brand signature, sized to the viewport and bleeding off the edge */}
      <div
        data-r-wrap
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[24vh] right-[-40vw] h-[106vh] sm:right-[-12vw] lg:right-[-5vw]"
      >
        {/* Three layers, one job each: the wrap leans to the pointer, the stage carries the
            opening move from the centre of the window, the svg drifts with the scroll. */}
        <div data-r-stage className="h-full">
          <svg
            data-r
            viewBox={MONOGRAM_VIEWBOX}
            className="h-full w-auto overflow-visible"
            style={{ transformOrigin: "60% 80%" }}
          >
            <defs>
              <linearGradient id="hero-r-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#213C63" />
                <stop offset="0.55" stopColor="#152A49" />
                <stop offset="1" stopColor="#0A182D" stopOpacity="0.2" />
              </linearGradient>
              {/* The veil: the r thins out towards its left side, where the copy runs.
                  Fully opaque while it is the loading mark; turned down as it lands. */}
              <linearGradient
                id="hero-r-veil-ramp"
                gradientUnits="userSpaceOnUse"
                x1={VB_X}
                x2={VB_X + VB_W}
                y1="0"
                y2="0"
              >
                <stop data-r-veil offset="0" stopColor="#fff" stopOpacity="1" />
                <stop data-r-veil offset="0.16" stopColor="#fff" stopOpacity="1" />
                <stop offset="0.6" stopColor="#fff" stopOpacity="1" />
              </linearGradient>
              <mask
                id="hero-r-veil"
                maskUnits="userSpaceOnUse"
                x={VB_X - 2}
                y={VB_Y - 2}
                width={VB_W + 4}
                height={VB_H + 4}
              >
                <rect x={VB_X - 2} y={VB_Y - 2} width={VB_W + 4} height={VB_H + 4} fill="url(#hero-r-veil-ramp)" />
              </mask>
            </defs>
            <g data-r-body mask="url(#hero-r-veil)">
              <path data-r-fill d={MONOGRAM_PATH} fill="url(#hero-r-fill)" style={{ opacity: 0 }} />
              <path
                data-r-outline
                d={MONOGRAM_PATH}
                fill="none"
                stroke="#D49A92"
                strokeWidth={OUTLINE_WIDTH}
              />
            </g>
          </svg>
        </div>
      </div>


      <Container className="relative flex min-h-[100svh] flex-col justify-end pb-10 pt-32 lg:pb-12">
        <div data-hero-copy className="max-w-[1120px]">
          <p data-hero-fade className="mb-7 eyebrow text-rosewood">
            {t("home", "heroEyebrow")}
          </p>
          <h1 className="display text-balance text-[clamp(2.3rem,12.4vw,2.9rem)] text-white sm:text-[clamp(2.9rem,6.3vw,6.1rem)]">
            <span data-headline className="block">{line1}</span>
            {line2 && (
              <span data-headline className="block text-navy-300">{line2}</span>
            )}
          </h1>
          <p
            data-hero-fade
            className="mt-8 max-w-[54ch] text-pretty text-[18px] leading-[1.65] text-navy-200 lg:text-[19px]"
          >
            {t("home", "heroSubtitle")}
          </p>
          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              to="/contact"
              className="inline-flex h-14 items-center rounded-full bg-rosewood px-8 text-[16px] font-semibold text-midnight transition-colors duration-200 hover:bg-gold-300"
            >
              {t("home", "heroCta2")}
            </Link>
            <Link
              to="/de-essentie"
              className="text-[16px] font-semibold text-white underline decoration-rosewood decoration-1 underline-offset-[6px] transition-all duration-200 hover:decoration-2"
            >
              {t("home", "heroCta1")}
            </Link>
          </div>
        </div>

        <dl className="mt-14 grid max-w-[1000px] grid-cols-2 gap-y-6 border-t border-white/10 pt-6 sm:grid-cols-4">
          {facts.map((f) => (
            <div data-fact key={f.label} className="flex flex-col-reverse gap-1">
              <dt className="text-[14px] text-navy-300">
                {f.team ? (
                  <Link to="/over-ons" className="underline decoration-white/25 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-rosewood">
                    {f.label}
                  </Link>
                ) : (
                  f.label
                )}
              </dt>
              <dd className="flex items-center gap-3 text-[34px] leading-tight tracking-[-0.02em] text-white">
                {f.value}
                {f.team && (
                  <span aria-hidden="true" className="hidden -space-x-2.5 lg:flex">
                    {faces.map((m) => (
                      <img
                        key={m.name}
                        src={m.photo}
                        alt=""
                        loading="lazy"
                        className="h-9 w-9 rounded-full object-cover object-top ring-2 ring-midnight"
                      />
                    ))}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <div aria-hidden="true" className="h-10" />
      </Container>
    </section>
  );
}
