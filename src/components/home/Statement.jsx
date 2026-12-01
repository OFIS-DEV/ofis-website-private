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

    mm.add("(min-width: 1024px)", () => {
      gsap.set(split.words, { opacity: 0.16 });
      gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=170%",
          pin: true,
          scrub: 0.6,
        },
      })
        .to(split.words, { opacity: 1, stagger: 0.05, ease: "none" });
      assemble({ trigger: root, start: "top top", end: "+=150%", scrub: 0.6 });
    });

    mm.add("(max-width: 1023px)", () => {
      gsap.set(split.words, { opacity: 0.2 });
      gsap.to(split.words, {
        opacity: 1,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 70%", end: "bottom 60%", scrub: true },
      });
      assemble({ trigger: "[data-frag-wrap]", start: "top 85%", end: "top 30%", scrub: 0.6 });
    });

    ScrollTrigger.refresh();
    return () => {
      mm.revert();
      split.revert();
    };
  }, [language]);

  return (
    <section ref={scope} className="relative bg-white text-midnight">
      <Container className="flex min-h-[100svh] flex-col justify-center py-28 lg:py-0">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-[15px] font-semibold text-rosewood-deep">{t("home", "categoryEyebrow")}</p>
            <h2 className="mt-6 font-heading text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] text-midnight text-balance">
              {t("home", "categoryTitle")}
            </h2>
            <div data-frag-wrap className="mt-10 max-w-[420px] lg:mt-14">
              <Fragments className="w-full overflow-visible" />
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
