import { photos } from "../data/photos";
import { Fragment } from "react";
import { PillarRingsFigure } from "../components/visual/PageVisuals";
import { PillarRings } from "../components/home/Illustrations";
import { Monogram } from "../components/brand/Logo";
import { motion } from "motion/react";
import PageTransition from "../components/animation/PageTransition";
import AnimatedSection from "../components/animation/AnimatedSection";
import SectionWrapper from "../components/layout/SectionWrapper";
import SectionHeading from "../components/ui/SectionHeading";
import StaggerChildren, {
  staggerItem,
} from "../components/animation/StaggerChildren";
import Button from "../components/ui/Button";
import CTASection from "../components/sections/CTASection";
import { getPillars } from "../data/pillars";
import { useLanguage } from "../context/LanguageContext";
import ImpactChart from "../components/visual/ImpactChart";

export default function UwPrivateOffice() {
  const { language, t } = useLanguage();
  const pillars = getPillars(language);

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
            {t("uwPrivateOffice", "heroEyebrow")}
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
            {t("uwPrivateOffice", "heroTitle")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-lg text-navy-200 leading-relaxed max-w-2xl"
          >
            {t("uwPrivateOffice", "heroDescription")}
          </motion.p>
        </div>
      </section>

      {/* Intro */}
      <SectionWrapper bg="cream" size="lg">
        <PillarRingsFigure className="mx-auto mb-12 w-[180px]" />
        <AnimatedSection className="max-w-3xl mx-auto text-center">
          <SectionHeading
            eyebrow={t("uwPrivateOffice", "pillarsEyebrow")}
            title={t("uwPrivateOffice", "pillarsTitle")}
            subtitle={t("uwPrivateOffice", "pillarsSubtitle")}
            align="center"
          />
        </AnimatedSection>
      </SectionWrapper>

      {/* Pillar detail sections */}
      {pillars.map((pillar, index) => (
        <Fragment key={pillar.id}>
          <SectionWrapper
            bg={index % 2 === 0 ? "white" : "cream"}
          >
            {/* Words and cards are centred on each other, so neither side leaves a hole.
                The cards sit two abreast; an odd last card takes the full width. */}
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <AnimatedSection
                direction={index % 2 === 0 ? "left" : "right"}
                className={`lg:col-span-5 ${index % 2 !== 0 ? "lg:order-2 lg:pl-6" : "lg:pr-6"}`}
              >
                <div className="flex items-center gap-4">
                  <PillarRings active={index} className="w-14 shrink-0" />
                  <span className="text-[13px] font-semibold tabular-nums text-rosewood-deep">
                    0{index + 1} <span className="text-warm-gray-400">/ 0{pillars.length}</span>
                  </span>
                </div>
                <h2 className="display mt-6 text-[clamp(2rem,2.8vw,2.7rem)] text-midnight">
                  {pillar.title}
                </h2>
                <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-warm-gray-600">
                  {pillar.fullDescription}
                </p>
              </AnimatedSection>

              <AnimatedSection
                direction={index % 2 === 0 ? "right" : "left"}
                delay={0.15}
                className={`lg:col-span-7 ${index % 2 !== 0 ? "lg:order-1" : ""}`}
              >
                <StaggerChildren className="grid gap-4 sm:grid-cols-2">
                  {pillar.features.map((feature, i) => (
                    <motion.div
                      key={feature.title}
                      variants={staggerItem}
                      className={`rounded-2xl p-6 ring-1 ring-midnight/[0.06] ${
                        index % 2 === 0 ? "bg-cream" : "bg-white"
                      } ${
                        pillar.features.length % 2 === 1 && i === pillar.features.length - 1
                          ? "sm:col-span-2"
                          : ""
                      }`}
                    >
                      <h3 className="text-[17px] leading-snug text-midnight">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-warm-gray-600">
                        {feature.description}
                      </p>
                    </motion.div>
                  ))}
                </StaggerChildren>
              </AnimatedSection>
            </div>
          </SectionWrapper>

          {pillar.id === "vermogensbeheer" && (
            <ImpactChart />
          )}
        </Fragment>
      ))}

      <CTASection
        title={t("uwPrivateOffice", "transitionTitle")}
        subtitle={t("uwPrivateOffice", "transitionDesc")}
        photo={photos.lighthouse}
      />
    </PageTransition>
  );
}
