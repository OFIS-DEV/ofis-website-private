import { motion } from "motion/react";
import { Monogram } from "../components/brand/Logo";
import PageTransition from "../components/animation/PageTransition";
import AnimatedSection from "../components/animation/AnimatedSection";
import SectionWrapper from "../components/layout/SectionWrapper";
import SectionHeading from "../components/ui/SectionHeading";
import StaggerChildren, {
  staggerItem,
} from "../components/animation/StaggerChildren";
import Photo from "../components/home/Photo";
import { photos } from "../data/photos";
import CTASection from "../components/sections/CTASection";
import { getTeam } from "../data/team";
import { getRegulators } from "../data/regulators";
import { useLanguage } from "../context/LanguageContext";

export default function OverOns() {
  const { language, t } = useLanguage();
  const team = getTeam(language);
  const regulators = getRegulators(language);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative bg-navy-900 overflow-hidden">
        <div className="absolute inset-0 bg-midnight" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-[28%] right-[-22%] h-[105%] text-navy-800/70 sm:right-[5%]">
          <Monogram className="h-full w-auto" />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-40 pb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="eyebrow text-rosewood mb-4"
          >
            {t("overOns", "heroEyebrow")}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.3,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="display text-[clamp(2.6rem,5.2vw,4.8rem)] text-white text-balance max-w-[20ch] mb-6"
          >
            {t("overOns", "heroTitle")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-lg text-navy-200 leading-relaxed max-w-2xl"
          >
            {t("overOns", "heroDescription")}
          </motion.p>
        </div>
      </section>

      {/* Story */}
      {/* One composition that fits a screen: the story and the two-line philosophy on the
          left, the photograph on the right with the team figure laid over its corner. */}
      <SectionWrapper bg="cream" size="md" className="lg:!py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <AnimatedSection direction="left" className="lg:col-span-5">
            <SectionHeading
              eyebrow={t("overOns", "storyEyebrow")}
              title={t("overOns", "storyTitle")}
              align="left"
            />
            <div className="space-y-4 text-[16px] leading-[1.7] text-warm-gray-600">
              <p>{t("overOns", "storyP1")}</p>
              <p>{t("overOns", "storyP2")}</p>
              <p>{t("overOns", "storyP3")}</p>
            </div>
            <div className="mt-8 border-t border-midnight/10 pt-6">
              <h3 className="text-[14px] font-semibold text-rosewood-deep">
                {t("overOns", "philosophyTitle")}
              </h3>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {["philosophy1", "philosophy2"].map((key) => (
                  <li key={key} className="flex gap-3">
                    <span aria-hidden="true" className="w-0.5 shrink-0 rounded-full bg-rosewood-deep" />
                    <p className="text-[17px] italic leading-snug text-midnight">{t("overOns", key)}</p>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.15} className="lg:col-span-6 lg:col-start-7">
            <div className="relative sm:pb-12 sm:pl-12">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-warm-gray-200 lg:aspect-[5/4]">
                <img
                  src={photos.pelicans.src(1400)}
                  alt={photos.pelicans.alt[language] || photos.pelicans.alt.nl}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover"
                  style={{ filter: "saturate(0.88) contrast(1.02)" }}
                />
              </div>
              <div className="relative mx-4 -mt-10 rounded-2xl bg-midnight p-6 shadow-[0_30px_60px_-30px_rgba(10,24,45,0.7)] sm:absolute sm:bottom-0 sm:left-0 sm:mx-0 sm:mt-0 sm:w-[19rem]">
                <p className="display text-[44px] text-rosewood">25+</p>
                <p className="mt-2 text-[17px] font-semibold text-white">
                  {t("overOns", "specialistsLabel")}
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-navy-300">
                  {t("overOns", "specialistsDesc")}
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      {/* Regulators */}
      <SectionWrapper bg="white">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-12">
          <SectionHeading
            eyebrow={t("overOns", "regulatorsEyebrow")}
            title={t("overOns", "regulatorsTitle")}
            subtitle={t("overOns", "regulatorsSubtitle")}
            align="center"
          />
        </AnimatedSection>
        <AnimatedSection>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
            {regulators.map((reg) => (
              <div
                key={reg.abbreviation}
                className="bg-cream rounded-lg px-3 py-5 text-center sm:p-6"
              >
                <div className="text-2xl font-heading text-navy-900 mb-2">
                  {reg.abbreviation}
                </div>
                {/* Long compounds ("gegevensbescherming") hyphenate instead of leaving the card. */}
                <p className="text-xs text-warm-gray-500 hyphens-auto [overflow-wrap:anywhere]">{reg.description}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </SectionWrapper>

      {/* Team */}
      <SectionWrapper bg="cream">
        <SectionHeading
          eyebrow={t("overOns", "teamEyebrow")}
          title={t("overOns", "teamTitle")}
          subtitle={t("overOns", "teamSubtitle")}
          align="center"
        />

        <StaggerChildren className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member) => (
            <motion.div
              key={member.name}
              variants={staggerItem}
              className="bg-white border border-warm-gray-100 rounded-lg p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 text-center group"
            >
              {/* Photo or initials fallback */}
              {member.photo ? (
                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto ring-2 ring-warm-gray-100 group-hover:ring-gold-700 transition-all duration-300">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-32 h-32 rounded-full bg-navy-900 flex items-center justify-center mx-auto group-hover:bg-navy-800 transition-colors duration-300">
                  <span className="text-3xl font-heading text-gold-400">
                    {member.name
                      .split(" ")
                      .filter((_, i, arr) => i === 0 || i === arr.length - 1)
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </span>
                </div>
              )}

              {/* Name & Role */}
              <h3 className="mt-6 text-xl font-heading text-navy-900">
                {member.name}
              </h3>
              <p className="mt-1 text-sm font-body font-semibold text-gold-700 uppercase tracking-wider">
                {member.role}
              </p>

              {/* Divider */}
              {(member.email || member.phone || member.linkedin) && (
                <div className="mt-6 h-px bg-warm-gray-100" />
              )}

              {/* Contact Info */}
              {(member.email || member.phone || member.linkedin) && (
                <div className="mt-6 space-y-3">
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center justify-center gap-2 text-sm text-warm-gray-500 hover:text-navy-900 transition-colors"
                    >
                      <svg
                        className="w-4 h-4 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                        />
                      </svg>
                      <span className="truncate">{member.email}</span>
                    </a>
                  )}
                  {member.phone && (
                    <a
                      href={`tel:${member.phone.replace(/\s/g, "")}`}
                      className="flex items-center justify-center gap-2 text-sm text-warm-gray-500 hover:text-navy-900 transition-colors"
                    >
                      <svg
                        className="w-4 h-4 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                        />
                      </svg>
                      <span>{member.phone}</span>
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 text-sm text-warm-gray-500 hover:text-navy-900 transition-colors"
                    >
                      <svg
                        className="w-4 h-4 shrink-0"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </StaggerChildren>
      </SectionWrapper>

      <CTASection />
    </PageTransition>
  );
}
