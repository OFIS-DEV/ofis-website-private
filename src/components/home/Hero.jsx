import { Link } from "react-router";
import { useLanguage } from "../../context/LanguageContext";
import useGsap from "../../hooks/useGsap";
import { gsap, SplitText, prefersReducedMotion } from "../../lib/gsap";
import { MONOGRAM_PATH } from "../brand/Logo";
import { MONOGRAM_VIEWBOX } from "../brand/logoPaths";
import { Container } from "./Shell";

/*
 * Opening screen. One orchestrated sequence on load:
 *   1. the mirrored r is drawn as a rosewood outline, then fills with deep navy
 *   2. the headline rises line by line out of a mask
 *   3. supporting copy, actions and facts settle in
 * On scroll the r drifts up and turns slightly while the copy recedes.
 */
export default function Hero() {
  const { t, language } = useLanguage();

  const [line1, ...rest] = t("home", "heroTitle").split(/(?<=\.)\s+/);
  const line2 = rest.join(" ");

  const facts = [
    { value: "2012", label: t("home", "statsFoundedLabel") },
    { value: "25+", label: t("home", "statsSpecialistsLabel") },
    { value: "24/7", label: t("home", "statsMyOrchestraLabel") },
    { value: "5", label: t("home", "statsRegulatorsLabel") },
  ];

  const scope = useGsap((root) => {
    const outline = root.querySelector("[data-r-outline]");
    const fill = root.querySelector("[data-r-fill]");
    const glyph = root.querySelector("[data-r]");

    if (prefersReducedMotion()) {
      gsap.set(fill, { opacity: 1 });
      return;
    }

    const length = outline.getTotalLength();
    const split = new SplitText(root.querySelectorAll("[data-headline]"), {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
    });

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.set(outline, { strokeDasharray: length, strokeDashoffset: length })
      .to(outline, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" })
      .to(fill, { opacity: 1, duration: 1.4, ease: "power1.out" }, "-=0.7")
      .to(outline, { opacity: 0.35, duration: 1.2 }, "<")
      .from(split.lines, { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0.5)
      .from("[data-hero-fade]", { y: 18, opacity: 0, duration: 1, stagger: 0.08 }, 1.1)
      .from("[data-fact]", { y: 14, opacity: 0, duration: 0.9, stagger: 0.06 }, 1.5);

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
      split.revert();
    };
  }, [language]);

  return (
    <section
      ref={scope}
      className="grain relative min-h-[100svh] overflow-hidden bg-midnight text-white"
    >
      {/* The mirrored r: brand signature, sized to the viewport and bleeding off the edge */}
      <div
        data-r-wrap
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[8vh] right-[-34vw] h-[78vh] opacity-70 sm:opacity-100 sm:right-[-4vw] lg:right-[5vw]"
      >
        <svg
          data-r
          viewBox={MONOGRAM_VIEWBOX}
          className="h-full w-auto overflow-visible"
          style={{ transformOrigin: "60% 80%" }}
        >
          <path data-r-fill d={MONOGRAM_PATH} fill="#182E4B" style={{ opacity: 0 }} />
          <path
            data-r-outline
            d={MONOGRAM_PATH}
            fill="none"
            stroke="#D49A92"
            strokeWidth="0.18"
            vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: 1.25 }}
          />
        </svg>
      </div>

      <Container className="relative flex min-h-[100svh] flex-col justify-end pb-10 pt-32 lg:pb-12">
        <div data-hero-copy className="max-w-[1120px]">
          <p data-hero-fade className="mb-7 text-[15px] font-semibold text-rosewood">
            {t("home", "heroEyebrow")}
          </p>
          <h1 className="display text-balance text-[clamp(2.9rem,6.3vw,6.1rem)] text-white">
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

        <dl className="mt-14 grid max-w-[920px] grid-cols-2 gap-y-6 border-t border-white/10 pt-6 sm:grid-cols-4">
          {facts.map((f) => (
            <div data-fact key={f.label} className="flex flex-col-reverse gap-1">
              <dt className="text-[14px] text-navy-300">{f.label}</dt>
              <dd className="font-heading text-[28px] leading-tight text-white">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
