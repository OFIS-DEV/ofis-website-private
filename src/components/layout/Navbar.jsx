import { useState } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import { getNavigation } from "../../data/navigation";
import { getSiteMetadata } from "../../data/siteMetadata";
import useScrollDirection from "../../hooks/useScrollDirection";
import LanguageToggle from "../ui/LanguageToggle";
import NavDropdown from "./NavDropdown";
import MobileMenu from "./MobileMenu";
import orchestraMidnight from "../../assets/images/orchestra-logo-midnight.svg";
import orchestraWhite from "../../assets/images/orchestra-logo-white.svg";
import myOrchestraWhite from "../../assets/images/MyOrchestraWhite.png";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollDirection, scrollY } = useScrollDirection();
  const location = useLocation();
  const { language, t } = useLanguage();

  const nav = getNavigation(language);
  const meta = getSiteMetadata(language);

  const isScrolled = scrollY > 20;
  const isHidden = scrollDirection === "down" && scrollY > 200;

  const isHomePage = location.pathname === "/";
  const useTransparent = isHomePage && !isScrolled;

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          useTransparent
            ? "bg-transparent"
            : "bg-white/95 backdrop-blur-md shadow-nav"
        }`}
        animate={{ y: isHidden ? -100 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex shrink-0 items-center gap-3">
              <img
                src={useTransparent ? orchestraWhite : orchestraMidnight}
                alt="Orchestra private office, charity office"
                className="h-12 lg:h-10 xl:h-14 w-auto max-w-none"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {nav.map((item) => (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() =>
                    item.children && setOpenDropdown(item.path)
                  }
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={item.path}
                    className={`px-3 py-2 text-sm font-medium tracking-wide xl:whitespace-nowrap transition-colors duration-200 relative group ${
                      useTransparent
                        ? "text-white/90 hover:text-white"
                        : "text-warm-gray-600 hover:text-navy-900"
                    } ${
                      location.pathname === item.path ||
                      location.pathname.startsWith(item.path + "/")
                        ? useTransparent
                          ? "text-white"
                          : "text-navy-900"
                        : ""
                    }`}
                  >
                    {item.label}
                    {item.children && (
                      <svg
                        className="inline-block ml-1 w-3 h-3"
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
                    )}
                    <span
                      className={`absolute bottom-0 left-3 right-3 h-0.5 bg-gold-700 transition-transform duration-200 origin-left ${
                        location.pathname === item.path ||
                        location.pathname.startsWith(item.path + "/")
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {item.children && openDropdown === item.path && (
                      <NavDropdown items={item.children} />
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Right side */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={meta.otherSite.url}
                aria-label={`Orchestra ${meta.otherSite.label}`}
                className={`group hidden xl:flex items-center gap-1 text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-200 ${
                  useTransparent
                    ? "text-white/90 hover:text-white"
                    : "text-warm-gray-600 hover:text-navy-900"
                }`}
              >
                {meta.otherSite.navLabel}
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
              <LanguageToggle transparent={useTransparent} />
              <Link
                to="/myorchestra"
                className="px-5 py-2.5 bg-gold-700 rounded-md hover:bg-gold-600 transition-colors duration-200 flex items-center"
              >
                <img
                  src={myOrchestraWhite}
                  alt="MyOrchestra"
                  className="h-4 w-auto"
                />
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <svg
                className={`w-6 h-6 ${
                  useTransparent ? "text-white" : "text-navy-900"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
