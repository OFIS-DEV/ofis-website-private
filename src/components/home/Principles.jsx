import { useLanguage } from "../../context/LanguageContext";
import useGsap from "../../hooks/useGsap";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../../lib/gsap";
import { Container } from "./Shell";
import { BeliefMark } from "./Illustrations";

/*
 * The light chapter. Investment beliefs read like a short essay:
 * the thesis stays put on the left while the three beliefs pass by on the right.
 */
export default function Principles() {
  const { t, language } = useLanguage();
  const principles = [1, 2, 3].map((n) => ({
    title: t("home", `philosophyPrinciple${n}Title`),
    body: t("home", `philosophyPrinciple${n}Body`),
  }));

  const scope = useGsap((root) => {
    if (prefersReducedMotion()) return;
    root.querySelectorAll("[data-belief]").forEach((el, i) => {
      const item = root.querySelector(`[data-belief-index="${i}"]`);
      if (item) {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          toggleClass: { targets: item, className: "is-active" },
        });
      }
      gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 82%" },
      });
      gsap.from(el.querySelectorAll("[data-draw]"), {
        strokeDashoffset: 1,
        opacity: 0,
        duration: 1.5,
        stagger: 0.12,
        ease: "power2.inOut",
        scrollTrigger: { trigger: el, start: "top 78%" },
      });
      gsap.from(el.querySelectorAll("[data-pop]"), {
        scale: 0,
        transformOrigin: "center",
        duration: 0.6,
        delay: 1.3,
        ease: "back.out(2)",
        scrollTrigger: { trigger: el, start: "top 78%" },
      });
    });
  }, [language]);

  return (
    <section ref={scope} className="relative overflow-clip bg-porcelain text-midnight">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(48% 42% at 12% 38%, rgba(212,154,146,0.20), transparent 72%), radial-gradient(40% 36% at 96% 88%, rgba(212,154,146,0.12), transparent 70%)",
        }}
      />
      <Container className="relative py-24 lg:py-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow text-rosewood-deep">{t("home", "philosophyEyebrow")}</p>
              <h2 className="display mt-6 text-[clamp(2.1rem,3.4vw,3.2rem)] text-midnight text-balance">
                {t("home", "philosophyTitle")}
              </h2>
              <ol className="mt-12 hidden border-l border-midnight/12 lg:block">
                {principles.map((p, i) => (
                  <li
                    key={p.title}
                    data-belief-index={i}
                    className="belief-index -ml-px border-l-2 border-transparent py-3 pl-6 text-[16px] leading-snug text-warm-gray-500 transition-colors duration-300"
                  >
                    {p.title}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6 lg:col-start-7 lg:space-y-8">
            {principles.map((p, i) => (
              <article
                data-belief
                key={p.title}
                className="rounded-[1.75rem] bg-white p-8 shadow-[0_1px_0_rgba(10,24,45,0.04),0_30px_60px_-34px_rgba(129,73,66,0.38)] ring-1 ring-midnight/[0.05] sm:p-10 lg:p-12"
              >
                <BeliefMark index={i} className="mb-8 h-24 w-24" />
                <h3 className="text-[clamp(1.35rem,1.8vw,1.7rem)] leading-[1.25] text-midnight">
                  {p.title}
                </h3>
                <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.75] text-warm-gray-700">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
