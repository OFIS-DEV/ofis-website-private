import Photo from "./Photo";
import { photos } from "../../data/photos";
import { useLanguage } from "../../context/LanguageContext";
import useGsap from "../../hooks/useGsap";
import { gsap, SplitText, ScrollTrigger, prefersReducedMotion } from "../../lib/gsap";
import { Container } from "./Shell";
import { Fragments } from "./Illustrations";

/*
 * "Wij staan niet op dezelfde meubelboulevard."
 * The section pins on desktop while the argument is read into existence:
 * each word lifts from a faint ghost to full white as the visitor scrolls,
 * so the pace of reading is the pace of the scroll.
 */
export default function Statement() {
  const { t, language } = useLanguage();

  const scope = useGsap((root) => {
    const frame = root.querySelector("[data-frag-frame]");
    if (prefersReducedMotion()) {
      gsap.set(frame, { strokeDashoffset: 0 });
      return undefined;
    }
    // Scattered pieces drift into one composed whole, then a frame closes around them.
    const assemble = (scrollTrigger) =>
      gsap
        .timeline({ scrollTrigger })
        .from("[data-frag]", {
          x: (i, el) => Number(el.dataset.from.split(",")[0]),
          y: (i, el) => Number(el.dataset.from.split(",")[1]),
          rotate: (i, el) => Number(el.dataset.from.split(",")[2]),
          ease: "power2.inOut",
          duration: 1,
        })
        .to(frame, { strokeDashoffset: 0, ease: "none", duration: 0.5 });
    const split = new SplitText(root.querySelectorAll("[data-read]"), { type: "words" });
    const mm = gsap.matchMedia();

    mm.add("(min-width: 0px)", () => {
      gsap.set(split.words, { opacity: 0.18 });
      gsap.to(split.words, {
        opacity: 1,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: { trigger: "[data-read]", start: "top 78%", end: "bottom 45%", scrub: 0.6 },
      });
      assemble({ trigger: "[data-frag-wrap]", start: "top 88%", end: "top 35%", scrub: 0.6 });
    });

    ScrollTrigger.refresh();
    return () => {
      mm.revert();
      split.revert();
    };
  }, [language]);

  return (
    <section ref={scope} className="relative z-10 -mt-10 rounded-t-[clamp(1.5rem,3vw,2.75rem)] bg-white text-midnight">
      <Container className="py-24 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-rosewood-deep">{t("home", "categoryEyebrow")}</p>
            <h2 className="mt-6 display text-[clamp(2.1rem,3.4vw,3.2rem)] text-midnight text-balance">
              {t("home", "categoryTitle")}
            </h2>
            <div className="relative mt-10 pb-14 pr-6 lg:mt-14">
              <Photo photo={photos.pier} lang={language} sizes="(min-width: 1024px) 480px, 92vw" />
              <div
                data-frag-wrap
                className="absolute bottom-0 right-0 w-[46%] max-w-[230px] rounded-2xl bg-white p-4 shadow-[0_24px_50px_-28px_rgba(10,24,45,0.45)] ring-1 ring-midnight/[0.06]"
              >
                <Fragments className="w-full overflow-visible" />
              </div>
            </div>
          </div>
          <div className="space-y-8 lg:col-span-6 lg:col-start-7">
            <p data-read className="text-[clamp(1.2rem,1.65vw,1.55rem)] leading-[1.55] text-midnight">
              {t("home", "categoryBody1")}
            </p>
            <p data-read className="text-[clamp(1.2rem,1.65vw,1.55rem)] leading-[1.55] text-midnight">
              {t("home", "categoryBody2")}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
