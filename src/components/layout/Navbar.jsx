import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import { getNavigation } from "../../data/navigation";
import { getSiteMetadata } from "../../data/siteMetadata";
import useScrollDirection from "../../hooks/useScrollDirection";
import LanguageToggle from "../ui/LanguageToggle";
import NavDropdown from "./NavDropdown";
import MobileMenu from "./MobileMenu";
import { BrandLockup } from "../brand/Logo";
import myOrchestraWhite from "../../assets/images/MyOrchestraMidnight.png";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollDirection, scrollY } = useScrollDirection();
  const location = useLocation();
  const { language, t } = useLanguage();

  const nav = getNavigation(language);
  const meta = getSiteMetadata(language);

  const isScrolled = scrollY > 20;

  // The bar tucks away while scrolling down, but comes back whenever it is wanted:
  // the pointer reaches the top edge of the window, rests on the bar or one of its
  // menus, or keyboard focus moves into it.
  const [pointerAtTop, setPointerAtTop] = useState(false);
  const [engaged, setEngaged] = useState(false);
  useEffect(() => {
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      // Reveal within 72px of the top; only let go again below 120px, so it does not flicker.
      setPointerAtTop((was) => (was ? e.clientY < 120 : e.clientY < 72));
    };
    const onLeave = () => setPointerAtTop(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const isHidden =
    scrollDirection === "down" && scrollY > 200 && !pointerAtTop && !engaged && openDropdown === null;

  const isHomePage = location.pathname === "/";
  // Every page opens on a midnight hero, so the bar starts clear everywhere.
  const useTransparent = !isScrolled;

  return (
    <>
      <motion.header
        className={`site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          useTransparent
            ? "bg-transparent"
            : "bg-white/90 backdrop-blur-xl shadow-[0_1px_0_rgba(10,24,45,0.08)]"
        }`}
        onPointerEnter={() => setEngaged(true)}
        onPointerLeave={() => setEngaged(false)}
        onFocus={() => setEngaged(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setEngaged(false);
        }}
        animate={{ y: isHidden ? -100 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          <div className="flex items-center justify-between h-20">
            {/* Logo. Where the margin allows, the 15 and its rule hang out to the left, so
                the wordmark stays exactly where it stood alone. */}
            <Link to="/" className="flex items-center min-[1400px]:-ml-[66px]" aria-label="Orchestra, 15 jaar, home">
              <BrandLockup landing className={`transition-colors duration-300 ${useTransparent ? "text-white" : "text-midnight"}`} />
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
                      useTransparent ? "text-white/75 hover:text-white" : "text-warm-gray-600 hover:text-midnight"
                    } ${
                      location.pathname === item.path ||
                      location.pathname.startsWith(item.path + "/")
                        ? useTransparent ? "!text-white" : "!text-midnight"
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
                      className={`absolute bottom-0 left-3 right-3 h-px ${useTransparent ? "bg-rosewood" : "bg-rosewood-deep"} transition-transform duration-200 origin-left ${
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
                className={`group hidden min-[1400px]:flex items-center gap-1 text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-200 ${
                  useTransparent ? "text-white/75 hover:text-white" : "text-warm-gray-600 hover:text-midnight"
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
                className="px-5 py-2.5 bg-rosewood rounded-full hover:bg-gold-300 transition-colors duration-200 flex items-center"
              >
                <img
                  src={myOrchestraWhite}
                  alt="MyOrchestra"
                  className="h-4 w-auto"
                />
              </Link>
            </div>

            {/* Mobile hamburger */}
            {/* A full-size touch target with its own surface, so it reads over the hero artwork. */}
            <button
              className={`lg:hidden -mr-1.5 inline-flex h-11 w-11 items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.96] ${
                useTransparent
                  ? "border-white/30 bg-midnight/45 text-white backdrop-blur-md"
                  : "border-midnight/15 bg-white text-midnight"
              }`}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <svg
                className="h-5 w-5"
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
