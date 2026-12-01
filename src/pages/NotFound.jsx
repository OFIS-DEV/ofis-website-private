import { motion } from "motion/react";
import Button from "../components/ui/Button";
import { useLanguage } from "../context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-navy-900 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-midnight" />

      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full border border-white/20" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full border border-white/10" />
      </div>

      <div className="relative text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[15px] font-semibold text-rosewood mb-6"
        >
          {t("notFound", "eyebrow")}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-[8rem] sm:text-[10rem] lg:text-[12rem] font-heading text-white leading-none mb-2"
        >
          404
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="h-0.75 w-16 bg-gold-700 mx-auto mb-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-2xl sm:text-3xl font-heading text-white mb-4"
        >
          {t("notFound", "title")}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-base text-navy-200 max-w-md mx-auto mb-10 leading-relaxed"
        >
          {t("notFound", "description")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <Button href="/" variant="primary" size="lg">
            {t("notFound", "button")}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
