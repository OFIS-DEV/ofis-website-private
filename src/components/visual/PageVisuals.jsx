import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import useGsap from "../../hooks/useGsap";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import Photo from "../home/Photo";
import { Fragments, PillarRings } from "../home/Illustrations";
import FeeGrowthChart from "../home/FeeGrowthChart";

/*
 * Visual building blocks shared by the inner pages, so every page carries the
 * same photography and line illustrations as the home page.
 */

/*
 * A photograph inside the page container, shown whole. It never grows taller than
 * about two thirds of the screen, so the full picture is in view at once on
 * any device. Under a midnight page header it sits half over the header's edge.
 */
const figureBg = { cream: "bg-cream", white: "bg-white" };

export function PhotoFigure({ photo, bg = "cream", overlap = true }) {
  const { language } = useLanguage();
  const scope = useGsap((root) => {
    if (prefersReducedMotion()) return;
    gsap.from(root.querySelector("[data-photo]"), {
      y: 28,
      opacity: 0,
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: { trigger: root, start: "top 88%" },
    });
  }, []);
  return (
    <figure ref={scope} className={`relative ${figureBg[bg] || figureBg.cream} ${overlap ? "" : "py-16 lg:py-24"}`}>
      {overlap && <div aria-hidden="true" className="absolute inset-x-0 top-0 h-24 bg-midnight lg:h-36" />}
      <div className="relative mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <div
          data-photo
          className="mx-auto"
          style={{ maxWidth: `min(100%, calc(62svh * ${photo.ratio}))` }}
        >
          <Photo photo={photo} lang={language} eager={overlap} />
          {photo.place && <figcaption className="mt-3 text-[13px] text-warm-gray-600">{photo.place}</figcaption>}
        </div>
      </div>
    </figure>
  );
}

// Kept so pages can keep importing the old name.
export const PhotoBand = PhotoFigure;

/* Loose pieces that assemble into one whole as the figure scrolls into view. */
export function FragmentsFigure({ className = "" }) {
  const scope = useGsap((root) => {
    const frame = root.querySelector("[data-frag-frame]");
    if (prefersReducedMotion()) {
      gsap.set(frame, { strokeDashoffset: 0 });
      return;
    }
    gsap
      .timeline({ scrollTrigger: { trigger: root, start: "top 85%", end: "top 35%", scrub: 0.6 } })
      .from(root.querySelectorAll("[data-frag]"), {
        x: (i, el) => Number(el.dataset.from.split(",")[0]),
        y: (i, el) => Number(el.dataset.from.split(",")[1]),
        rotate: (i, el) => Number(el.dataset.from.split(",")[2]),
        ease: "power2.inOut",
        duration: 1,
      })
      .to(frame, { strokeDashoffset: 0, ease: "none", duration: 0.5 });
  }, []);
  return (
    <div ref={scope} className={className}>
      <Fragments className="w-full overflow-visible" />
    </div>
  );
}

/* The fee comparison, on its own dark band. */
export function FeeChartBand() {
  const { language } = useLanguage();
  const scope = useGsap((root) => {
    if (prefersReducedMotion()) {
      gsap.set("[data-chart-line]", { strokeDashoffset: 0 });
      return;
    }
    gsap
      .timeline({ scrollTrigger: { trigger: root, start: "top 70%" } })
      .to("[data-chart-line]", { strokeDashoffset: 0, duration: 1.8, stagger: 0.18, ease: "power2.inOut" })
      .from("[data-chart-area]", { opacity: 0, duration: 1 }, "-=0.8")
      .from("[data-chart-label]", { opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.9");
  }, [language]);
  return (
    <section ref={scope} className="grain relative bg-abyss py-20 text-white lg:py-28">
      <figure className="mx-auto max-w-[1080px] px-6 sm:px-10">
        <FeeGrowthChart />
      </figure>
    </section>
  );
}

/* The three pillars as rings; the highlight moves from one to the next. */
export function PillarRingsFigure({ className = "" }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 2400);
    return () => clearInterval(id);
  }, []);
  return <PillarRings active={active} className={className} />;
}
