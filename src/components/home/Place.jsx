import { Link } from "react-router";
import { useLanguage } from "../../context/LanguageContext";
import { getSiteMetadata } from "../../data/siteMetadata";
import useGsap from "../../hooks/useGsap";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { photos } from "../../data/photos";
import Photo from "./Photo";
import { Container } from "./Shell";

/* Where Orchestra is: The Hague at dusk, with an open invitation to come by. */
export default function Place() {
  const { t, language } = useLanguage();
  const meta = getSiteMetadata(language);

  const scope = useGsap((root) => {
    if (prefersReducedMotion()) return;
    gsap.from("[data-place-copy] > *, [data-place-photo]", {
      y: 24,
      opacity: 0,
      duration: 1.1,
      stagger: 0.1,
      ease: "expo.out",
      scrollTrigger: { trigger: root, start: "top 65%" },
    });
  }, [language]);

  return (
    <section ref={scope} className="bg-midnight text-white">
      <Container className="py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div data-place-copy className="lg:col-span-5">
            <p className="text-[15px] font-semibold text-rosewood">
              {meta.address.street}, {meta.address.city}
            </p>
            <h2 className="display mt-5 text-[clamp(2.2rem,3.8vw,3.6rem)] text-white text-balance">
              {t("contact", "ctaTitle")}
            </h2>
            <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.65] text-navy-100">
              {t("contact", "ctaSubtitle")}
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-block text-[16px] font-semibold text-white underline decoration-rosewood decoration-1 underline-offset-[6px] hover:decoration-2"
            >
              {t("home", "heroCta2")}
            </Link>
          </div>
          <figure data-place-photo className="lg:col-span-7">
            <Photo photo={photos.hague} lang={language} sizes="(min-width: 1024px) 720px, 100vw" />
            <figcaption className="mt-3 text-[13px] text-navy-300">{photos.hague.place}</figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
