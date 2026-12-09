import { motion } from "motion/react";
import { Link } from "react-router";
import { FragmentsFigure } from "../components/visual/PageVisuals";
import Photo from "../components/home/Photo";
import Process from "../components/home/Process";
import { photos } from "../data/photos";
import { Monogram } from "../components/brand/Logo";
import PageTransition from "../components/animation/PageTransition";
import AnimatedSection from "../components/animation/AnimatedSection";
import SectionWrapper from "../components/layout/SectionWrapper";
import SectionHeading from "../components/ui/SectionHeading";
import CTASection from "../components/sections/CTASection";
import { useLanguage } from "../context/LanguageContext";

export default function DeEssentie() {
  const { t, language } = useLanguage();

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
            {t("deEssentie", "heroEyebrow")}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="display text-[clamp(2.6rem,5.2vw,4.8rem)] text-white text-balance max-w-[20ch] mb-6"
          >
            {t("deEssentie", "heroTitle")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-lg text-navy-200 leading-relaxed max-w-2xl"
          >
            {t("deEssentie", "heroDescription")}
          </motion.p>
        </div>
      </section>

      {/* Core philosophy */}
      <SectionWrapper bg="cream" size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <AnimatedSection direction="left">
            <SectionHeading
              eyebrow={t("deEssentie", "visionEyebrow")}
              title={t("deEssentie", "visionTitle")}
              align="left"
            />
            <div className="space-y-6 text-warm-gray-600 leading-relaxed">
              <p>{t("deEssentie", "visionP1")}</p>
              <p>{t("deEssentie", "visionP2")}</p>
              <p>{t("deEssentie", "visionP3")}</p>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.15}>
            <Photo photo={photos.polder} lang={language} sizes="(min-width: 1024px) 600px, 92vw" />
            <div className="relative mx-4 -mt-12 rounded-[1.75rem] bg-white p-8 shadow-[0_30px_60px_-34px_rgba(129,73,66,0.38)] ring-1 ring-midnight/[0.05] sm:mx-8 lg:p-10">
              <div className="h-0.75 w-10 bg-gold-700 mb-6" />
              <h3 className="text-2xl font-heading text-navy-900 mb-6">
                {t("deEssentie", "pricingTitle")}
              </h3>
              <p className="text-warm-gray-600 leading-relaxed mb-6">
                {t("deEssentie", "pricingP1")}
              </p>
              <p className="text-warm-gray-600 leading-relaxed mb-8">
                {t("deEssentie", "pricingP2")}
              </p>
              <div className="pt-6 border-t border-warm-gray-100">
                <Link
                  to="/vaste-vergoeding"
                  className="text-[16px] font-semibold text-midnight underline decoration-rosewood-deep decoration-1 underline-offset-[6px] hover:decoration-2"
                >
                  {t("home", "feeLogicReadMore")}
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      {/* Quote section */}
      <SectionWrapper bg="white">
        <FragmentsFigure className="mx-auto mb-14 w-full max-w-[380px]" />
        <AnimatedSection className="max-w-3xl mx-auto text-center">
          <blockquote className="text-2xl sm:text-3xl font-heading text-navy-900 leading-snug mb-6">
            &ldquo;{t("deEssentie", "quoteText")}&rdquo;
          </blockquote>
          <p className="text-warm-gray-500 font-semibold">{t("deEssentie", "quoteAuthor")}</p>
          <p className="text-sm text-warm-gray-400">{t("deEssentie", "quoteRole")}</p>
        </AnimatedSection>
      </SectionWrapper>

      <Process />

      <CTASection
        title={t("deEssentie", "ctaTitle")}
        subtitle={t("deEssentie", "ctaSubtitle")}
      />
    </PageTransition>
  );
}
