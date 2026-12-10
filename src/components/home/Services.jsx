import { useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../../context/LanguageContext";
import { getPillars } from "../../data/pillars";
import { Container } from "./Shell";
import { PillarRings } from "./Illustrations";

/*
 * The three pillars side by side, small enough to take in at once.
 * Moving the pointer (or focus) across the three names switches the detail below
 * and lights the matching ring in the figure above, so the link between the name
 * and the ring is visible without scrolling. One pillar is always selected.
 */
export default function Services() {
  const { t, language } = useLanguage();
  const pillars = getPillars(language);
  const [open, setOpen] = useState(0);

  return (
    <div className="bg-abyss">
      <section className="rounded-t-[clamp(1.5rem,3vw,2.75rem)] bg-white text-midnight">
        <Container className="py-24 lg:py-32">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-rosewood-deep">
                {t("uwPrivateOffice", "pillarsEyebrow")}
              </p>
              <h2 className="display mt-6 text-[clamp(2.1rem,3.4vw,3.2rem)] text-balance">
                {t("uwPrivateOffice", "pillarsTitle")}
              </h2>
            </div>
            <div className="flex items-center gap-8 lg:col-span-6 lg:col-start-7">
              <PillarRings active={open} className="w-[112px] shrink-0 sm:w-[150px] lg:w-[170px]" />
              <p className="max-w-[44ch] text-[16px] leading-[1.7] text-warm-gray-600 sm:text-[17px]">
                {t("uwPrivateOffice", "pillarsSubtitle")}
              </p>
            </div>
          </div>

          {/* The three names: one row on larger screens, three short rows on a phone. */}
          <div
            role="tablist"
            aria-label={t("uwPrivateOffice", "pillarsEyebrow")}
            className="mt-14 grid sm:grid-cols-3 sm:gap-8 lg:mt-16 lg:gap-10"
          >
            {pillars.map((p, i) => {
              const isOpen = open === i;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  id={`pillar-tab-${p.id}`}
                  aria-selected={isOpen}
                  aria-controls={`pillar-${p.id}`}
                  onMouseEnter={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                  onClick={() => setOpen(i)}
                  className="group relative flex items-baseline gap-4 border-t border-midnight/12 py-5 text-left sm:block sm:py-6"
                >
                  {/* The selected name is marked by a rosewood rule growing over the hairline. */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-px left-0 h-0.5 w-full origin-left bg-rosewood-deep transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                      isOpen ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                  <span
                    className={`block text-[13px] font-semibold tabular-nums transition-colors duration-300 ${
                      isOpen ? "text-rosewood-deep" : "text-warm-gray-400"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className={`display block text-[clamp(1.5rem,2.5vw,2.3rem)] transition-colors duration-300 sm:mt-3 ${
                      isOpen ? "text-midnight" : "text-midnight/35 group-hover:text-midnight/60"
                    }`}
                  >
                    {p.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* All three details share one cell, so the section keeps its height while they swap. */}
          <div className="grid border-t border-midnight/12 pt-8 sm:border-t-0 sm:pt-4">
            {pillars.map((p, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={p.id}
                  role="tabpanel"
                  id={`pillar-${p.id}`}
                  aria-labelledby={`pillar-tab-${p.id}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={`col-start-1 row-start-1 grid content-start gap-8 transition-[opacity,transform] ease-[cubic-bezier(.16,1,.3,1)] lg:grid-cols-12 lg:gap-10 ${
                    isOpen
                      ? "translate-y-0 opacity-100 duration-500"
                      : "pointer-events-none translate-y-2 opacity-0 duration-200"
                  }`}
                >
                  <div className="lg:col-span-5">
                    <p className="max-w-[46ch] text-[17px] leading-[1.7] text-warm-gray-700">
                      {p.shortDescription}
                    </p>
                    <Link
                      to="/uw-private-office"
                      data-cursor={language === "en" ? "View" : "Bekijk"}
                      className="mt-6 inline-block text-[16px] font-semibold text-midnight underline decoration-rosewood-deep decoration-1 underline-offset-[6px] hover:decoration-2"
                    >
                      {p.title}
                    </Link>
                  </div>
                  <ul className="grid content-start gap-x-10 gap-y-3 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
                    {p.features.map((f) => (
                      <li key={f.title} className="border-t border-midnight/10 pt-3">
                        <p className="text-[16px] font-semibold text-midnight">{f.title}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}
