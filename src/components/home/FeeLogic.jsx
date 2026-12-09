import { Link } from "react-router";
import { useLanguage } from "../../context/LanguageContext";
import useGsap from "../../hooks/useGsap";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { Container } from "./Shell";
import FeeGrowthChart from "./FeeGrowthChart";

/*
 * The economic argument. Three analogies arrive one after another as the
 * visitor scrolls, then the conclusion lands in rosewood.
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
      y: 24,
      opacity: 0,
      duration: 0.9,
      stagger: 0.14,
      ease: "expo.out",
      scrollTrigger: { trigger: "[data-analogies]", start: "top 85%" },
    });
    gsap.from("[data-analogy-mark]", {
      scaleX: 0,
      duration: 0.9,
      stagger: 0.14,
      ease: "power2.out",
      scrollTrigger: { trigger: "[data-analogies]", start: "top 85%" },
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
    <div className="bg-porcelain">
      <section ref={scope} className="grain relative overflow-clip rounded-t-[clamp(1.5rem,3vw,2.75rem)] bg-abyss text-white">
        <Container className="py-24 lg:py-28">
          {/* The heading's longest word ("verantwoordelijkheid.") has to fit its column,
              so text and chart only sit side by side once there is room for both. */}
          <div className="grid items-center gap-12 xl:grid-cols-12 xl:gap-10">
            <div className="xl:col-span-5">
              <p className="eyebrow text-rosewood">{t("home", "feeLogicEyebrow")}</p>
              <h2 className="display mt-6 max-w-[18ch] text-[clamp(1.75rem,7.6vw,2.4rem)] text-white text-balance sm:text-[clamp(2.2rem,2.7vw,2.7rem)]">
                {t("home", "feeLogicTitle")}
              </h2>
              <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.7] text-navy-200">
                {t("home", "feeLogicIntro")}
              </p>
            </div>
            <figure data-chart className="mx-auto w-full max-w-[880px] xl:col-span-7 xl:max-w-none">
              <FeeGrowthChart />
            </figure>
          </div>

          <ul data-analogies className="mt-16 grid gap-8 border-t border-white/10 pt-12 lg:mt-20 lg:grid-cols-3 lg:gap-10">
            {analogies.map((a) => (
              <li key={a} data-analogy>
                <span
                  data-analogy-mark
                  aria-hidden="true"
                  className="mb-5 block h-px w-16 origin-left bg-rosewood"
                />
                <span className="font-heading text-[clamp(1.15rem,1.45vw,1.4rem)] leading-[1.4] text-navy-100">
                  {a}
                </span>
              </li>
            ))}
          </ul>

          <div data-conclusion className="mt-16 flex flex-wrap items-end justify-between gap-x-12 gap-y-8 lg:mt-20">
            <p className="display max-w-[24ch] text-[clamp(1.7rem,2.6vw,2.5rem)] text-rosewood text-balance">
              {t("home", "feeLogicSubhead")}
            </p>
            <Link
              to="/vaste-vergoeding"
              className="text-[16px] font-semibold text-white underline decoration-rosewood decoration-1 underline-offset-[6px] transition-all duration-200 hover:decoration-2"
            >
              {t("home", "feeLogicReadMore")}
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
