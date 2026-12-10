import { Link } from "react-router";
import Photo from "../home/Photo";
import { useLanguage } from "../../context/LanguageContext";
import { getSiteMetadata } from "../../data/siteMetadata";

// The single invitation that closes a page. Same surface as the footer below it,
// so the two read as one ending instead of two stacked blocks.
// With a photo it is two balanced halves, centred on each other: the words and the
// actions on the left, the picture on the right. Without one, the title sits left and
// the supporting line and actions right.
export default function CTASection({ title, subtitle, photo }) {
  const { language, t } = useLanguage();
  const meta = getSiteMetadata(language);

  const heading = (
    <h2 className="display text-[clamp(2.2rem,4.2vw,3.9rem)] text-white text-balance">
      {title || t("home", "ctaTitle")}
    </h2>
  );
  const line = (
    <p className="max-w-[44ch] text-[17px] leading-[1.7] text-navy-200">
      {subtitle || t("home", "ctaSubtitle")}
    </p>
  );
  const actions = (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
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
  );

  return (
    <section className="grain warm-glow-high relative overflow-clip bg-abyss text-white">
      <div className="mx-auto max-w-[1320px] px-6 py-24 sm:px-10 lg:px-14 lg:py-28">
        {photo ? (
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              {heading}
              <div className="mt-7">{line}</div>
              <div className="mt-9">{actions}</div>
            </div>
            <figure className="lg:col-span-5 lg:col-start-8">
              <Photo photo={photo} lang={language} sizes="(min-width: 1024px) 520px, 92vw" />
            </figure>
          </div>
        ) : (
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">{heading}</div>
            <div className="lg:col-span-4 lg:col-start-9">
              {line}
              <div className="mt-8">{actions}</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
