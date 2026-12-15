import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import { getNavigation } from "../../data/navigation";
import { getSiteMetadata } from "../../data/siteMetadata";
import LanguageToggle from "../ui/LanguageToggle";
import orchestraWhite from "../../assets/images/orchestra-logo-white.svg";
import myOrchestraWhite from "../../assets/images/MyOrchestraWhite.png";

export default function MobileMenu({ open, onClose }) {
  const [expanded, setExpanded] = useState(null);
  const { language, t } = useLanguage();

  const nav = getNavigation(language);
  const meta = getSiteMetadata(language);

  const toggleExpand = (path) => {
    setExpanded(expanded === path ? null : path);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-navy-900 z-50 overflow-y-auto"
          >
            {/* Close button */}
            <div className="flex items-center justify-between p-6">
              <img
                src={orchestraWhite}
                alt="Orchestra private office, charity office"
                className="h-12 w-auto shrink-0"
              />
              <div className="flex items-center gap-3">
                <LanguageToggle transparent />
                <button
                  onClick={onClose}
                  className="p-2 text-white/70 hover:text-white"
                  aria-label="Close menu"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Navigation */}
            <nav className="px-6 pb-8">
              {nav.map((item) => (
                <div key={item.path} className="border-b border-navy-800">
                  {item.children ? (
                    <>
                      <button
                        onClick={() => toggleExpand(item.path)}
                        className="w-full flex items-center justify-between py-4 text-white/90 hover:text-white text-lg font-medium"
                      >
                        {item.label}
                        <svg
                          className={`w-4 h-4 transition-transform duration-200 ${
                            expanded === item.path ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>
                      <AnimatePresence>
                        {expanded === item.path && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="pb-3 pl-4 space-y-1">
                              <Link
                                to={item.path}
                                onClick={onClose}
                                className="block py-2 text-gold-400 text-sm font-medium"
                              >
                                {t("nav", "overview")}
                              </Link>
                              {item.children.map((child) => (
                                <Link
                                  key={child.path}
                                  to={child.path}
                                  onClick={onClose}
                                  className="block py-2 text-navy-200 hover:text-white text-sm"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      onClick={onClose}
                      className="block py-4 text-white/90 hover:text-white text-lg font-medium"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}

              {/* Sister site switch */}
              <a
                href={meta.otherSite.url}
                className="group mt-6 flex items-center gap-1.5 py-2 text-sm font-medium text-navy-200 hover:text-white transition-colors duration-200"
              >
                {meta.otherSite.label}
                <svg
                  className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
              </a>

              {/* MyOrchestra CTA */}
              <div className="mt-6">
                <Link
                  to="/myorchestra"
                  onClick={onClose}
                  className="flex items-center justify-center px-6 py-3 bg-gold-700 rounded-md hover:bg-gold-600 transition-colors"
                >
                  <img
                    src={myOrchestraWhite}
                    alt="MyOrchestra"
                    className="h-4 w-auto"
                  />
                </Link>
              </div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
