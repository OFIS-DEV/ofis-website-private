import { useLanguage } from "../../context/LanguageContext";
import useGsap from "../../hooks/useGsap";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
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
    root.querySelectorAll("[data-belief]").forEach((el) => {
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
    <section ref={scope} className="bg-porcelain text-midnight">
      <Container className="py-28 lg:py-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-32">
              <p className="text-[15px] font-semibold text-rosewood-deep">{t("home", "philosophyEyebrow")}</p>
              <h2 className="display mt-6 text-[clamp(2.3rem,3.8vw,3.6rem)] text-midnight text-balance">
                {t("home", "philosophyTitle")}
              </h2>
              <p className="mt-8 max-w-[46ch] text-[17px] leading-[1.7] text-warm-gray-600">
                {t("home", "philosophyIntro")}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            {principles.map((p, i) => (
              <article
                data-belief
                key={p.title}
                className="border-t border-midnight/12 py-12 first:border-t-0 first:pt-0 lg:py-16"
              >
                <BeliefMark index={i} className="mb-8 h-28 w-28" />
                <h3 className="font-heading text-[clamp(1.6rem,2.3vw,2.1rem)] leading-[1.2] text-midnight">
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
