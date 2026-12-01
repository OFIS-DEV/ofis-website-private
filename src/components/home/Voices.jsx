import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import { getTestimonials } from "../../data/testimonials";
import { Container } from "./Shell";

/*
 * One voice at a time, set large in the serif. The list of who is speaking
 * doubles as the control, so there are no arrows or dots to decode.
 */
export default function Voices() {
  const { t, language } = useLanguage();
  const items = getTestimonials(language);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = items[active];

  return (
    <section className="bg-white text-midnight">
      <Container className="py-28 lg:py-40">
        <p className="text-[15px] font-semibold text-rosewood-deep">{t("home", "testimonialsEyebrow")}</p>

        <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <figure className="min-h-[16rem] lg:col-span-8" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <blockquote className="font-heading text-[clamp(1.6rem,3.2vw,2.9rem)] leading-[1.3] text-midnight text-balance">
                  “{current.quote}”
                </blockquote>
                <figcaption className="mt-8 text-[16px] text-warm-gray-600">
                  <span className="font-semibold text-midnight">{current.name}</span>, {current.organization}
                </figcaption>
              </motion.div>
            </AnimatePresence>
          </figure>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 self-end lg:col-span-3 lg:col-start-10 lg:flex-col lg:gap-0">
            {items.map((item, i) => (
              <li key={`${item.name}-${i}`}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className={`group flex w-full items-baseline gap-3 py-2 text-left text-[15px] transition-colors duration-200 lg:border-t lg:border-midnight/10 lg:py-3 ${
                    active === i ? "text-midnight" : "text-warm-gray-500 hover:text-midnight"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full transition-colors duration-200 ${
                      active === i ? "bg-rosewood-deep" : "bg-transparent"
                    }`}
                  />
                  <span>
                    <span className="font-semibold">{item.name}</span>
                    <span className="hidden lg:inline">, {item.organization}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
