import { useState, useCallback } from "react";
import { Link } from "react-router";
import { useLanguage } from "../../context/LanguageContext";
import { getSiteMetadata } from "../../data/siteMetadata";
import { getRegulators } from "../../data/regulators";
import PdfModal from "../ui/PdfModal";
import { Wordmark } from "../brand/Logo";
import useGsap from "../../hooks/useGsap";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

const quickLinkPaths = [
  "/de-essentie",
  "/uw-private-office",
  "/over-ons",
  "/nieuws-opinie",
  "/contact",
];

const legalDocs = [
  { key: "legalLink1", src: "/docs/voorwaarden-orchestra-bv.pdf" },
  { key: "legalLink2", src: "/docs/voorwaarden-orchestra-ga.pdf" },
  { key: "legalLink3", src: "/docs/voorwaarden-myorchestra.pdf" },
  { key: "legalLink4", src: "/docs/privacy-cookieverklaring.pdf" },
  { key: "legalLink5", src: "/docs/duurzaamheid.pdf" },
  { key: "legalLink6", src: "/docs/beloningsbeleid.pdf" },
];

export default function Footer() {
  const { language, t } = useLanguage();
  const meta = getSiteMetadata(language);
  const regs = getRegulators(language);

  const [pdfModal, setPdfModal] = useState({ open: false, src: "", title: "" });
  const openPdf = useCallback((src, title) => setPdfModal({ open: true, src, title }), []);
  const closePdf = useCallback(() => setPdfModal({ open: false, src: "", title: "" }), []);

  const quickLinks = quickLinkPaths.map((path, i) => ({
    label: t("footer", `quickLink${i + 1}`),
    path,
  }));

  // The wordmark rises out of the bottom edge as the footer comes into view.
  const scope = useGsap((root) => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      root.querySelector("[data-footer-mark]"),
      { yPercent: 55 },
      {
        yPercent: 0,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom bottom", scrub: true },
      }
    );
  }, [language]);

  const legalLinks = legalDocs.map((doc) => ({
    label: t("footer", doc.key),
    src: doc.src,
  }));

  const linkClass = "text-[15px] text-navy-200 transition-colors duration-200 hover:text-white";
  const headClass = "text-[14px] text-navy-400";

  return (
    <>
      <footer ref={scope} className="relative overflow-hidden bg-abyss text-white">
        <div className="mx-auto max-w-[1320px] px-6 pt-20 sm:px-10 lg:px-14 lg:pt-24">
          <div className="grid gap-12 border-t border-white/10 pt-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="max-w-[38ch] text-[15px] leading-[1.7] text-navy-200">{meta.description}</p>
              <a
                href={meta.otherSite.url}
                className="mt-6 inline-block text-[15px] font-semibold text-white underline decoration-rosewood decoration-1 underline-offset-[6px] hover:decoration-2"
              >
                Orchestra {meta.otherSite.label}
              </a>
            </div>

            <nav aria-label={t("footer", "quickLinksTitle")} className="lg:col-span-2 lg:col-start-6">
              <p className={headClass}>{t("footer", "quickLinksTitle")}</p>
              <ul className="mt-5 space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className={linkClass}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-3">
              <p className={headClass}>{t("footer", "legalTitle")}</p>
              <ul className="mt-5 space-y-3">
                {legalLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => openPdf(link.src, link.label)}
                      className={`${linkClass} text-left`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className={headClass}>{t("footer", "contactTitle")}</p>
              <address className="mt-5 space-y-3 not-italic text-[15px] leading-[1.7] text-navy-200">
                <p>
                  {meta.address.street}
                  <br />
                  {meta.address.postalCode} {meta.address.city}
                </p>
                <p>
                  <a href={`tel:${meta.phone.replace(/[\s()]/g, "")}`} className={linkClass}>{meta.phone}</a>
                  <br />
                  <a href={`mailto:${meta.email}`} className={linkClass}>{meta.email}</a>
                </p>
                <p>
                  <a href={meta.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    LinkedIn
                  </a>
                </p>
              </address>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 text-[13px] text-navy-400">
            <p>
              &copy; {new Date().getFullYear()} {meta.fullName}. {t("footer", "allRightsReserved")}
            </p>
            <p>
              {regs.map((r) => r.abbreviation).join(", ")}
            </p>
          </div>
        </div>

        <div aria-hidden="true" className="mt-10 overflow-hidden px-6 sm:px-10 lg:px-14">
          <div data-footer-mark className="mx-auto max-w-[1320px]">
            <Wordmark className="h-auto w-full text-navy-800" title="" />
          </div>
        </div>
      </footer>

      <PdfModal
        isOpen={pdfModal.open}
        onClose={closePdf}
        src={pdfModal.src}
        title={pdfModal.title}
      />
    </>
  );
}
