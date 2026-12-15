import PageTransition from "../components/animation/PageTransition";
import SectionWrapper from "../components/layout/SectionWrapper";
import { getLegalGroups } from "../data/legalDocuments";
import { useLanguage } from "../context/LanguageContext";

export default function Documents() {
  const { language, t } = useLanguage();
  const groups = getLegalGroups(language);

  return (
    <PageTransition>
      <section className="bg-linear-to-br from-navy-950 via-navy-900 to-navy-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-12 lg:pt-36 lg:pb-14">
          <h1 className="text-4xl sm:text-5xl font-heading text-white leading-[1.1] mb-4">
            {t("documents", "title")}
          </h1>
          <p className="text-lg text-navy-200 leading-relaxed max-w-2xl">
            {t("documents", "subtitle")}
          </p>
        </div>
      </section>

      <SectionWrapper size="sm">
        <div className="divide-y divide-warm-gray-200">
          {groups.map((group, i) => (
            <div
              key={group.title ?? i}
              className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8 py-8 first:pt-0 last:pb-0"
            >
              <h2 className="text-xl font-heading text-navy-900 lg:pt-3">
                {group.title ?? t("documents", "otherTitle")}
              </h2>
              <ul className="lg:col-span-2">
                {group.links.map((link) => (
                  <li key={link.src}>
                    <a
                      href={link.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-6 -mx-4 px-4 py-3.5 rounded-md text-navy-900 hover:bg-cream transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-gold-700"
                    >
                      <span className="font-medium">{link.label}</span>
                      <span className="flex shrink-0 items-center gap-2 text-sm text-warm-gray-600 group-hover:text-navy-900 transition-colors duration-200">
                        PDF
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 17L17 7M9 7h8v8"
                          />
                        </svg>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </PageTransition>
  );
}
