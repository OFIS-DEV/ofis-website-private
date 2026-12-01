import { useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../../context/LanguageContext";
import { getPillars } from "../../data/pillars";
import { Container } from "./Shell";
import { PillarRings } from "./Illustrations";

/*
 * The three pillars as an index rather than three equal cards.
 * One row is open at a time; hovering or focusing a row opens it.
 */
export default function Services() {
  const { t, language } = useLanguage();
  const pillars = getPillars(language);
  const [open, setOpen] = useState(0);


  return (
    <section className="bg-white text-midnight">
      <Container className="py-28 lg:py-40">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[15px] font-semibold text-rosewood-deep">
              {t("uwPrivateOffice", "pillarsEyebrow")}
            </p>
            <h2 className="display mt-6 text-[clamp(2.4rem,4.4vw,4.2rem)] text-balance">
              {t("uwPrivateOffice", "pillarsTitle")}
            </h2>
          </div>
          <div className="flex items-end gap-8 lg:col-span-6 lg:col-start-7">
            <PillarRings active={open} className="hidden w-[150px] shrink-0 sm:block lg:w-[190px]" />
            <p className="max-w-[44ch] text-[17px] leading-[1.7] text-warm-gray-600">
              {t("uwPrivateOffice", "pillarsSubtitle")}
            </p>
          </div>
        </div>

        <ul className="mt-20 border-b border-midnight/12">
          {pillars.map((p, i) => {
            const isOpen = open === i;
            return (
              <li
                key={p.id}
                className="border-t border-midnight/12"
                onMouseEnter={() => setOpen(i)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`pillar-${p.id}`}
                  onClick={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                  className="flex w-full items-baseline justify-between gap-6 py-8 text-left lg:py-10"
                >
                  <span
                    className={`display text-[clamp(2.2rem,6vw,5.6rem)] transition-colors duration-300 ${
                      isOpen ? "text-midnight" : "text-midnight/30"
                    }`}
                  >
                    {p.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-[32px] font-light leading-none text-rosewood-deep transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  id={`pillar-${p.id}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-10 pb-12 lg:grid-cols-12 lg:pb-14">
                      <div className="lg:col-span-5">
                        <p className="max-w-[46ch] text-[17px] leading-[1.7] text-warm-gray-700">
                          {p.shortDescription}
                        </p>
                        <Link
                          to="/uw-private-office"
                          data-cursor={language === "en" ? "View" : "Bekijk"}
                          className="mt-8 inline-block text-[16px] font-semibold text-midnight underline decoration-rosewood-deep decoration-1 underline-offset-[6px] hover:decoration-2"
                        >
                          {p.title}
                        </Link>
                      </div>
                      <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
                        {p.features.map((f) => (
                          <li key={f.title}>
                            <p className="text-[16px] font-semibold text-midnight">{f.title}</p>
                            <p className="mt-1.5 text-[15px] leading-[1.6] text-warm-gray-600">{f.description}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>

    </section>
  );
}
