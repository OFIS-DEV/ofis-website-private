import { Link } from "react-router";
import { useLanguage } from "../../context/LanguageContext";
import useGsap from "../../hooks/useGsap";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { Container } from "./Shell";
import FeeGrowthChart from "./FeeGrowthChart";

/*
 * The economic argument. Three analogies arrive one after another as the
 * visitor scrolls, then the conclusion lands in rosewood. The honest
 * footnote sits beside it in a narrower, quieter column.
 */
export default function FeeLogic() {
  const { t, language } = useLanguage();
  const analogies = [1, 2, 3].map((n) => t("home", `feeLogicAnalogy${n}`));

  const scope = useGsap((root) => {
    if (prefersReducedMotion()) {
      gsap.set("[data-chart-line]", { strokeDashoffset: 0 });
      return;
    }
    gsap
      .timeline({ scrollTrigger: { trigger: "[data-chart]", start: "top 75%" } })
      .to("[data-chart-line]", { strokeDashoffset: 0, duration: 1.8, stagger: 0.18, ease: "power2.inOut" })
      .from("[data-chart-area]", { opacity: 0, duration: 1 }, "-=0.8")
      .from("[data-chart-label]", { opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.9");
    gsap.from("[data-analogy]", {
      xPercent: -6,
      opacity: 0.08,
      stagger: 0.35,
      ease: "power2.out",
      scrollTrigger: { trigger: "[data-analogies]", start: "top 78%", end: "bottom 55%", scrub: 0.8 },
    });
    gsap.from("[data-analogy-mark]", {
      scaleX: 0,
      stagger: 0.35,
      ease: "power2.out",
      scrollTrigger: { trigger: "[data-analogies]", start: "top 70%", end: "bottom 50%", scrub: 0.8 },
    });
    gsap.from("[data-conclusion]", {
      y: 30,
      opacity: 0,
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: { trigger: "[data-conclusion]", start: "top 85%" },
    });
  }, [language]);

  return (
    <section ref={scope} className="grain relative bg-abyss text-white">
      <Container className="py-28 lg:py-40">
        <div className="max-w-[980px]">
          <p className="text-[15px] font-semibold text-rosewood">{t("home", "feeLogicEyebrow")}</p>
          <h2 className="display mt-6 text-[clamp(2.4rem,4.6vw,4.4rem)] text-white text-balance">
            {t("home", "feeLogicTitle")}
          </h2>
          <p className="mt-8 max-w-[62ch] text-[18px] leading-[1.7] text-navy-200">
            {t("home", "feeLogicIntro")}
          </p>
        </div>

        <figure data-chart className="mt-16 max-w-[1080px] lg:mt-24">
          <FeeGrowthChart />
        </figure>

        <ul data-analogies className="mt-20 space-y-8 lg:mt-28 lg:space-y-10">
          {analogies.map((a) => (
            <li key={a} data-analogy className="relative max-w-[30ch] lg:max-w-none">
              <span className="font-heading text-[clamp(1.5rem,3vw,2.75rem)] leading-[1.25] text-navy-100">
                {a}
              </span>
              <span
                data-analogy-mark
                aria-hidden="true"
                className="mt-4 block h-px w-24 origin-left bg-rosewood"
              />
            </li>
          ))}
        </ul>

        <div className="mt-24 grid gap-14 border-t border-white/10 pt-14 lg:mt-32 lg:grid-cols-12 lg:gap-10">
          <div data-conclusion className="lg:col-span-7">
            <p className="display text-[clamp(1.9rem,3.4vw,3.2rem)] text-rosewood text-balance">
              {t("home", "feeLogicSubhead")}
            </p>
            <p className="mt-8 max-w-[52ch] text-[17px] leading-[1.7] text-navy-200">
              {t("home", "feeLogicSynthesis")}
            </p>
            <Link
              to="/vaste-vergoeding"
              className="mt-10 inline-block text-[16px] font-semibold text-white underline decoration-rosewood decoration-1 underline-offset-[6px] transition-all duration-200 hover:decoration-2"
            >
              {t("home", "feeLogicReadMore")}
            </Link>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <p className="text-[15px] font-semibold text-navy-300">{t("home", "frictionEyebrow")}</p>
            <h3 className="mt-4 font-heading text-[22px] leading-[1.3] text-white">
              {t("home", "frictionTitle")}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.75] text-navy-300">{t("home", "frictionBody")}</p>
          </aside>
        </div>
      </Container>
    </section>
  );
}
