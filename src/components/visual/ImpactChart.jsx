import { useLanguage } from "../../context/LanguageContext";
import useGsap from "../../hooks/useGsap";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { impactYears, impactSeries } from "../../data/impactCosts";

/*
 * "Impactkosten": what five cost models did to $1,000 in the S&P 500 between 1967 and 2026.
 * Same visual language as the fee chart on the home page: midnight ground, a white line
 * for the best case, rosewood for everything that costs, outcomes labelled on the right.
 */
const LINE = ["#FFFFFF", "#F3D4D0", "#DFB1AA", "#BC8179", "#9B5F57"];
const X0 = 70;
const X1 = 560;
const Y0 = 380;
const Y1 = 40;
const MAX = 500;
const T0 = 1967;
const T1 = 2026.12;

const x = (t) => X0 + ((X1 - X0) * (t - T0)) / (T1 - T0);
const y = (v) => Y0 - ((Y0 - Y1) * v) / MAX;

const COPY = {
  nl: {
    eyebrow: "De impact van kosten",
    title: "Wat kosten doen met $ 1.000, belegd in 1967",
    intro: "Dezelfde belegging in de S&P 500, vijf kostenmodellen. Het verschil zit niet in het rendement, maar in wat er onderweg afgaat.",
    labels: {
      none: "Geen kosten",
      one: "1,00% per jaar",
      twoHalf: "2,5% per jaar",
      perf: "1,5% per jaar + 20% prestatievergoeding (high watermark)",
      fof: "Fund of funds",
    },
    source: "Bron: S&P 500 Total Returns (inclusief dividendherbelegging), 1967 tot februari 2026.",
    alt: "Grafiek: $ 1.000 belegd in de S&P 500 van 1967 tot februari 2026 bij vijf kostenmodellen.",
    money: (v) => `$ ${Math.round(v).toLocaleString("nl-NL")}`,
    axis: (v) => `$ ${v}K`,
  },
  en: {
    eyebrow: "The impact of costs",
    title: "What costs do to $1,000 invested in 1967",
    intro: "The same investment in the S&P 500 under five cost models. The difference is not the return, but what comes off along the way.",
    labels: {
      none: "No costs",
      one: "1.00% a year",
      twoHalf: "2.5% a year",
      perf: "1.5% a year + 20% performance fee (high watermark)",
      fof: "Fund of funds",
    },
    source: "Source: S&P 500 Total Returns (dividends reinvested), 1967 to February 2026.",
    alt: "Chart: $1,000 invested in the S&P 500 from 1967 to February 2026 under five cost models.",
    money: (v) => `$${Math.round(v).toLocaleString("en-US")}`,
    axis: (v) => `$${v}K`,
  },
};

const path = (values) =>
  values.map((v, i) => `${i ? "L" : "M"}${x(impactYears[i]).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
const area = (values) => `${path(values)} L${X1} ${Y0} L${X0} ${Y0} Z`;

function Plot({ c, withLabels }) {
  const ticks = [100, 200, 300, 400, 500];
  const years = [1970, 1980, 1990, 2000, 2010, 2020];
  // Label slots, top to bottom, tied back to each line's end point.
  const slots = [58, 150, 232, 296, 368];
  return (
    <>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={X0} x2={X1} y1={y(v)} y2={y(v)} stroke="#35547B" strokeOpacity="0.45" strokeDasharray="2 5" />
          <text x={X0 - 10} y={y(v) + 4} textAnchor="end" fill="#748EB1" fontSize="11">
            {c.axis(v)}
          </text>
        </g>
      ))}
      {years.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={Y1} y2={Y0} stroke="#35547B" strokeOpacity="0.18" />
          <line x1={x(t)} x2={x(t)} y1={Y0} y2={Y0 + 6} stroke="#35547B" />
          <text x={x(t)} y={Y0 + 22} textAnchor="middle" fill="#748EB1" fontSize="11">
            {t}
          </text>
        </g>
      ))}
      <path d={`M${X0} ${Y1 - 12} V ${Y0} H ${X1 + 8}`} stroke="#4E6E97" strokeWidth="1.25" strokeLinecap="round" />

      {impactSeries.map((s, i) => (
        <path key={`a-${s.key}`} data-impact-area d={area(s.values)} fill="#D49A92" fillOpacity={i === 0 ? 0.06 : 0.09} />
      ))}
      {[...impactSeries].reverse().map((s) => {
        const i = impactSeries.indexOf(s);
        return (
          <path
            key={s.key}
            data-impact-line
            d={path(s.values)}
            stroke={LINE[i]}
            strokeWidth={i === 0 ? 2.25 : 1.6}
            strokeLinejoin="round"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
          />
        );
      })}
      <g data-impact-label>
        {impactSeries.map((s, i) => (
          <circle key={s.key} cx={X1} cy={y(s.end / 1000)} r={i === 0 ? 4.5 : 3.5} fill={LINE[i]} />
        ))}
      </g>

      {withLabels &&
        impactSeries.map((s, i) => (
          <g key={s.key} data-impact-label>
            <path
              d={`M${X1 + 8} ${y(s.end / 1000)} H ${X1 + 20} L ${X1 + 38} ${slots[i] - 5} H ${X1 + 48}`}
              stroke={LINE[i]}
              strokeOpacity="0.6"
            />
            <text x={X1 + 56} y={slots[i]} fill={LINE[i]} fontSize="16" fontWeight="600">
              {c.money(s.end)}
            </text>
            <text x={X1 + 56} y={slots[i] + 18} fill="#9EB3CE" fontSize="12">
              {c.labels[s.key].split(" + ")[0]}
              {c.labels[s.key].includes(" + ") ? " +" : ""}
            </text>
            {c.labels[s.key].includes(" + ") && (
              <text x={X1 + 56} y={slots[i] + 34} fill="#9EB3CE" fontSize="12">
                {c.labels[s.key].split(" + ")[1]}
              </text>
            )}
          </g>
        ))}
    </>
  );
}

export default function ImpactChart() {
  const { language } = useLanguage();
  const c = COPY[language] || COPY.nl;

  const scope = useGsap((root) => {
    if (prefersReducedMotion()) {
      gsap.set("[data-impact-line]", { strokeDashoffset: 0 });
      return;
    }
    gsap
      .timeline({ scrollTrigger: { trigger: root.querySelector("figure"), start: "top 72%" } })
      .to("[data-impact-line]", { strokeDashoffset: 0, duration: 2.2, stagger: 0.15, ease: "power2.inOut" })
      .from("[data-impact-area]", { opacity: 0, duration: 1.1, stagger: 0.08 }, "-=1.4")
      .from("[data-impact-label]", { opacity: 0, duration: 0.6, stagger: 0.08 }, "-=0.9");
  }, [language]);

  return (
    <section ref={scope} className="grain relative bg-abyss py-24 text-white lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow text-rosewood">{c.eyebrow}</p>
            <h2 className="display mt-6 text-[clamp(1.9rem,2.8vw,2.7rem)] text-white text-balance">{c.title}</h2>
            <p className="mt-6 max-w-[44ch] text-[17px] leading-[1.7] text-navy-200">{c.intro}</p>
          </div>
          <figure className="lg:col-span-8">
            <svg viewBox="0 0 860 420" className="hidden w-full overflow-visible sm:block" role="img" aria-label={c.alt} fill="none">
              <Plot c={c} withLabels />
            </svg>
            <svg viewBox="0 20 580 400" className="w-full overflow-visible sm:hidden" role="img" aria-label={c.alt} fill="none">
              <Plot c={c} withLabels={false} />
            </svg>
            <ul className="mt-6 space-y-3 sm:hidden">
              {impactSeries.map((s, i) => (
                <li key={s.key} className="flex items-baseline gap-3 text-[14px]">
                  <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ background: LINE[i] }} />
                  <span className="font-semibold text-white">{c.money(s.end)}</span>
                  <span className="text-navy-300">{c.labels[s.key]}</span>
                </li>
              ))}
            </ul>
            <figcaption className="mt-5 text-[13px] leading-[1.6] text-navy-400">{c.source}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
