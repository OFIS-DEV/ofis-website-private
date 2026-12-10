import { useLanguage } from "../../context/LanguageContext";
import { getProcessSteps } from "../../data/processSteps";
import useGsap from "../../hooks/useGsap";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { Container } from "./Shell";
import { Monogram } from "../brand/Logo";

/*
 * The five steps are a real sequence, so they are numbered and they move in order.
 * On desktop the section pins and the steps travel sideways with the scroll,
 * a rosewood line measuring how far along the visitor is.
 * On smaller screens and with reduced motion it is a plain vertical list.
 */
export default function Process() {
  const { t, language } = useLanguage();
  const steps = getProcessSteps(language);

  const scope = useGsap((root) => {
    if (prefersReducedMotion()) return undefined;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const track = root.querySelector("[data-track]");
      const distance = () => track.scrollWidth - window.innerWidth;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      tl.to(track, { x: () => -distance(), ease: "none" }, 0).to(
        "[data-progress]",
        { scaleX: 1, ease: "none" },
        0
      ).to("[data-process-r]", { xPercent: -26, ease: "none" }, 0);
      root.querySelectorAll("[data-step]").forEach((step) => {
        gsap.from(step.querySelector("[data-step-num]"), {
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: step,
            containerAnimation: tl,
            start: "left 85%",
            end: "left 45%",
            scrub: true,
          },
        });
      });
    });
    return () => mm.revert();
  }, [language]);

  return (
    <section ref={scope} className="relative overflow-hidden bg-porcelain text-midnight">
      {/* Depth behind the steps: warm light in two corners and the r, large and barely there,
          which slides the other way as the steps pass. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(46% 52% at 2% 100%, rgba(212,154,146,0.24), transparent 70%), radial-gradient(38% 42% at 100% 0%, rgba(212,154,146,0.14), transparent 70%)",
        }}
      />
      <div
        data-process-r
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[24%] right-[-2%] hidden h-[112%] text-rosewood-deep/[0.06] lg:block"
      >
        <Monogram draw={false} className="h-full w-auto" />
      </div>
      <div className="relative flex min-h-[100svh] flex-col justify-center py-28 lg:py-0">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="eyebrow text-rosewood-deep">{t("home", "processEyebrow")}</p>
              <h2 className="display mt-6 text-[clamp(2.1rem,3.4vw,3.2rem)] text-midnight">
                {t("home", "processTitle")}
              </h2>
            </div>
            <p className="max-w-[40ch] text-[17px] leading-[1.7] text-warm-gray-600">
              {t("home", "processSubtitle")}
            </p>
          </div>
          <div aria-hidden="true" className="mt-14 hidden h-px w-full bg-midnight/10 lg:block">
            <div data-progress className="h-px w-full origin-left scale-x-0 bg-rosewood-deep" />
          </div>
        </Container>

        <ol
          data-track
          className="mt-16 flex flex-col gap-14 px-6 sm:px-10 lg:mt-20 lg:w-max lg:flex-row lg:gap-0 lg:pl-[max(3.5rem,calc((100vw-1320px)/2+3.5rem))] lg:pr-[12vw]"
        >
          {steps.map((s) => (
            <li
              data-step
              key={s.number}
              className="relative lg:w-[min(36vw,520px)] lg:shrink-0 lg:border-l lg:border-midnight/10 lg:pb-6 lg:pl-10 lg:pr-16"
            >
              {/* Bar line with its marker: the steps read as bars in a score. */}
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-0 hidden h-[9px] w-[9px] rounded-full bg-rosewood-deep lg:block"
              />
              <span
                data-step-num
                className="block font-heading text-[clamp(4.5rem,9vw,8.5rem)] leading-none text-rosewood-deep"
              >
                {s.number}
              </span>
              <h3 className="mt-6 text-[26px] font-semibold tracking-[-0.01em] text-midnight">{s.title}</h3>
              <p className="mt-4 max-w-[42ch] text-[16px] leading-[1.7] text-warm-gray-600">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
