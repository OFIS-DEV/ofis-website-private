import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import { getTestimonials } from "../../data/testimonials";
import { Container } from "./Shell";

const HOLD = 8000; // how long one voice stays before the next takes over

/*
 * One voice at a time, set large. That there are several, and that the visitor can
 * choose, is made plain three ways: every speaker has a card of their own, the card
 * of the one speaking fills with a line that shows time passing, and there are
 * previous/next buttons with a count. The rotation pauses while the pointer or
 * keyboard focus is on the section, and does not run with reduced motion.
 */
export default function Voices() {
  const { t, language } = useLanguage();
  const items = getTestimonials(language);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const current = items[active];
  const auto = !reduce && !paused;
  const en = language === "en";

  useEffect(() => {
    if (!auto) return undefined;
    const id = setTimeout(() => setActive((a) => (a + 1) % items.length), HOLD);
    return () => clearTimeout(id);
  }, [auto, active, items.length]);

  const step = (d) => setActive((a) => (a + d + items.length) % items.length);
  const arrow =
    "inline-flex h-11 w-11 items-center justify-center rounded-full border border-midnight/20 text-midnight transition-[background-color,border-color,color,transform] duration-200 ease-out hover:border-midnight hover:bg-midnight hover:text-white active:scale-[0.96]";

  return (
    <section
      className="bg-blush text-midnight"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <Container className="py-24 lg:py-32">
        <div className="flex items-end justify-between gap-6">
          <p className="eyebrow text-rosewood-deep">{t("home", "testimonialsEyebrow")}</p>
          <div className="flex items-center gap-3">
            <span className="mr-2 text-[14px] tabular-nums text-warm-gray-600" aria-hidden="true">
              <span className="font-semibold text-midnight">0{active + 1}</span> / 0{items.length}
            </span>
            <button type="button" onClick={() => step(-1)} className={arrow} aria-label={en ? "Previous client" : "Vorige klant"}>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 12H5m6-6-6 6 6 6" />
              </svg>
            </button>
            <button type="button" onClick={() => step(1)} className={arrow} aria-label={en ? "Next client" : "Volgende klant"}>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        <figure className="mt-10 min-h-[15rem] max-w-[1040px] sm:min-h-[13rem] lg:mt-12 lg:min-h-[15.5rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote
              key={active}
              initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-[clamp(1.5rem,2.9vw,2.6rem)] leading-[1.3] text-midnight text-balance"
            >
              “{current.quote}”
            </motion.blockquote>
          </AnimatePresence>
        </figure>

        {/* Who is speaking: one card each. The card is the control. */}
        <ul className="mt-10 grid grid-cols-2 gap-3 lg:mt-12 lg:grid-cols-4 lg:gap-4">
          {items.map((item, i) => {
            const on = active === i;
            return (
              <li key={`${item.name}-${i}`}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={`group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border px-4 pb-4 pt-5 text-left transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out active:scale-[0.98] sm:px-5 ${
                    on
                      ? "border-transparent bg-white shadow-[0_24px_48px_-30px_rgba(129,73,66,0.55)]"
                      : "border-rosewood-deep/20 bg-transparent hover:border-rosewood-deep/50 hover:bg-white/60"
                  }`}
                >
                  {/* Time passing for the voice that is speaking. */}
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-rosewood-deep/15">
                    {on && (
                      <span
                        key={`${active}-${auto}`}
                        className="voice-progress block h-full origin-left bg-rosewood-deep"
                        style={auto ? { animationDuration: `${HOLD}ms` } : { animation: "none" }}
                      />
                    )}
                  </span>
                  <span
                    className={`text-[13px] font-semibold tabular-nums transition-colors duration-300 ${
                      on ? "text-rosewood-deep" : "text-warm-gray-400"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className={`mt-3 text-[16px] font-semibold leading-tight transition-colors duration-300 ${
                      on ? "text-midnight" : "text-warm-gray-600 group-hover:text-midnight"
                    }`}
                  >
                    {item.name}
                  </span>
                  <span className="mt-1 text-[14px] leading-snug text-warm-gray-500">{item.organization}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
