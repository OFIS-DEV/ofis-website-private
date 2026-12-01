import { Outlet, useLocation, useMatches } from "react-router";
import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import CookieConsent from "../components/ui/CookieConsent";
import Cursor from "../components/ui/Cursor";
import { ScrollTrigger } from "../lib/gsap";

const BASE_TITLE = "Orchestra Private Office";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    // New page, new layout: let ScrollTrigger measure again once it has painted.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}

function DocumentTitle() {
  const matches = useMatches();
  const { language, t } = useLanguage();
  const match = [...matches].reverse().find((m) => m.handle?.titleKey);

  useEffect(() => {
    const title = match?.handle?.titleKey
      ? t("titles", match.handle.titleKey)
      : null;
    document.title = title ? `${title} | ${BASE_TITLE}` : BASE_TITLE;
  }, [match, language, t]);

  return null;
}

export default function RootLayout() {
  return (
    <>
      <ScrollToTop />
      <DocumentTitle />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CookieConsent />
      <Cursor />
    </>
  );
}
