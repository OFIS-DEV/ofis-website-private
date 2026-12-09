import { Link } from "react-router";
import { useLanguage } from "../../context/LanguageContext";
import { getRegulators } from "../../data/regulators";
import { getSiteMetadata } from "../../data/siteMetadata";
import useGsap from "../../hooks/useGsap";
import { gsap, SplitText, prefersReducedMotion } from "../../lib/gsap";
import { Container } from "./Shell";
import RhythmR from "./RhythmR";

/* The one invitation on the page, with "our different sound" drawn beside it in the r,
   followed by who keeps watch over Orchestra. */
export default function Closing() {
  const { t, language } = useLanguage();
  const regs = getRegulators(language);
  const meta = getSiteMetadata(language);

  const scope = useGsap((root) => {
    if (prefersReducedMotion()) return undefined;
    // autoSplit re-measures the lines once the web font has loaded or the width changes,
    // so the masks always match the lines actually on screen.
    const split = SplitText.create(root.querySelector("[data-cta-title]"), {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          duration: 1.2,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: root, start: "top 65%" },
        }),
    });
    return () => split.revert();
  }, [language]);

  return (
    <div className="bg-blush">
    <section ref={scope} className="grain warm-glow-high relative overflow-clip rounded-t-[clamp(1.5rem,3vw,2.75rem)] bg-abyss text-white">
      <Container className="pb-16 pt-28 lg:pt-36">
        <div className="grid items-end gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow text-rosewood">
              {meta.address.street}, {meta.address.city}
            </p>
            <h2 data-cta-title className="display mt-6 max-w-[16ch] text-[clamp(2.6rem,5.6vw,5.4rem)] text-white">
              {t("home", "ctaTitle")}
            </h2>
            <p className="mt-10 max-w-[44ch] text-[18px] leading-[1.65] text-navy-200">{t("home", "ctaSubtitle")}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                to="/contact"
                className="inline-flex h-14 items-center rounded-full bg-rosewood px-8 text-[16px] font-semibold text-midnight transition-colors duration-200 hover:bg-gold-300"
              >
                {t("home", "ctaButton1")}
              </Link>
              <a
                href={meta.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[16px] font-semibold text-white underline decoration-rosewood decoration-1 underline-offset-[6px] hover:decoration-2"
              >
                {t("home", "ctaButton2")}
              </a>
            </div>
          </div>
          <figure className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:col-start-9 lg:mx-0 lg:max-w-none">
            <RhythmR className="w-full" />
          </figure>
        </div>

        <div className="mt-20 border-t border-white/10 pt-10">
          <p className="text-[14px] text-navy-300">{t("home", "trustBadgesLabel")}</p>
          <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {regs.map((r) => (
              <li key={r.abbreviation} title={r.name}>
                <p className="font-heading text-[24px] leading-none text-white">{r.abbreviation}</p>
                <p className="mt-2 text-[13px] leading-snug text-navy-300">{r.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
    </div>
  );
}
