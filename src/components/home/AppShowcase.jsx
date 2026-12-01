import { useLanguage } from "../../context/LanguageContext";
import useGsap from "../../hooks/useGsap";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import appMock from "../../assets/images/app-mock.png";
import qrAppStore from "../../assets/images/qr-appstore.png";
import qrPlayStore from "../../assets/images/qr-playstore.png";
import { Container } from "./Shell";

const APP_STORE_URL = "https://apps.apple.com/nl/app/my-orchestra/id1614141535?l=en-GB";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.orchestra.myorchestra.mobile&pcampaignid=web_share";

/* MyOrchestra in the hand. The phone rises against the scroll for a little depth. */
export default function AppShowcase() {
  const { t, language } = useLanguage();
  const features = [1, 2, 3].map((n) => t("home", `appFeature${n}`));

  const scope = useGsap((root) => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      "[data-phone]",
      { yPercent: 14 },
      {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
  }, [language]);

  const stores = [
    { href: APP_STORE_URL, label: `${t("home", "appDownloadAppStore")} App Store`, qr: qrAppStore },
    { href: PLAY_STORE_URL, label: `${t("home", "appDownloadPlayStore")} Google Play`, qr: qrPlayStore },
  ];

  return (
    <section ref={scope} className="grain relative overflow-hidden bg-midnight text-white">
      <Container className="py-28 lg:py-36">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="relative order-2 lg:order-1 lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy-700/40 blur-3xl"
            />
            <img
              data-phone
              src={appMock}
              alt={t("home", "appTitle")}
              className="relative mx-auto w-full max-w-[520px]"
              loading="lazy"
            />
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
            <p className="text-[15px] font-semibold text-rosewood">{t("home", "appEyebrow")}</p>
            <h2 className="display mt-6 text-[clamp(2.4rem,4.4vw,4.2rem)] text-white">{t("home", "appTitle")}</h2>
            <p className="mt-8 max-w-[46ch] text-[17px] leading-[1.7] text-navy-200">{t("home", "appDescription")}</p>
            <ul className="mt-10 space-y-3">
              {features.map((f) => (
                <li key={f} className="flex items-baseline gap-4 text-[16px] text-white">
                  <span aria-hidden="true" className="h-px w-6 shrink-0 translate-y-[-4px] bg-rosewood" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-wrap gap-8">
              {stores.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4"
                >
                  <img
                    src={s.qr}
                    alt=""
                    className="hidden h-20 w-20 rounded-md bg-white p-1.5 lg:block"
                    loading="lazy"
                  />
                  <span className="text-[15px] font-semibold text-white underline decoration-rosewood decoration-1 underline-offset-[6px] group-hover:decoration-2">
                    {s.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
