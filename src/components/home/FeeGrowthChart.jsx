import { useLanguage } from "../../context/LanguageContext";

/*
 * What a fee does to wealth over twenty-five years.
 * Every figure comes from the site's own worked example on the fixed-fee page
 * (the fixedFee.arithmeticRow* strings): the same starting wealth, four fee
 * models, four outcomes. The curves run from the starting wealth to each stated
 * outcome at a constant yearly growth rate, so the picture always matches the table.
 */
const START = 10; // starting wealth in millions, as stated in fixedFee.arithmeticIntro
const YEARS = 25;

const LINE = ["#FFFFFF", "#DFB1AA", "#BC8179", "#9B5F57"];
const X0 = 64;
const X1 = 470;
const Y0 = 330;
const Y1 = 40;

const num = (s) => Number((String(s).match(/\d+(?:[.,]\d+)?/) || ["0"])[0].replace(",", "."));

function Body({ rows, max, tick, lang, withLabels }) {
  const x = (t) => X0 + ((X1 - X0) * t) / YEARS;
  const y = (v) => Y0 - ((Y0 - Y1) * v) / max;
  const at = (end, t) => START * Math.pow(end / START, t / YEARS);
  const path = (end) =>
    Array.from({ length: YEARS + 1 }, (_, t) => `${t ? "L" : "M"}${x(t).toFixed(1)} ${y(at(end, t)).toFixed(1)}`).join(" ");
  const money = (v) => (lang === "en" ? `€ ${v}m` : `€ ${String(v).replace(".", ",")} mln`);

  const ticks = [];
  for (let v = tick; v <= max; v += tick) ticks.push(v);
  const years = [0, 5, 10, 15, 20, 25];
  const best = rows[0].end;
  const worst = rows[rows.length - 1].end;
  const gap =
    `${path(best)} ` +
    Array.from({ length: YEARS + 1 }, (_, i) => {
      const t = YEARS - i;
      return `L${x(t).toFixed(1)} ${y(at(worst, t)).toFixed(1)}`;
    }).join(" ") +
    " Z";

  return (
    <>
      {/* grid */}
      {ticks.map((v) => (
        <g key={v}>
          <line x1={X0} x2={X1} y1={y(v)} y2={y(v)} stroke="#35547B" strokeOpacity="0.45" strokeDasharray="2 5" />
          <text x={X0 - 10} y={y(v) + 4} textAnchor="end" fill="#748EB1" fontSize="11">
            {money(v)}
          </text>
        </g>
      ))}
      {years.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={Y0} y2={Y0 + 6} stroke="#35547B" />
          {t > 0 && <line x1={x(t)} x2={x(t)} y1={Y1} y2={Y0} stroke="#35547B" strokeOpacity="0.18" />}
          <text x={x(t)} y={Y0 + 22} textAnchor="middle" fill="#748EB1" fontSize="11">
            {t}
          </text>
        </g>
      ))}
      <path d={`M${X0} ${Y1 - 12} V ${Y0} H ${X1 + 8}`} stroke="#4E6E97" strokeWidth="1.25" strokeLinecap="round" />
      <text x={X1} y={Y0 + 44} textAnchor="end" fill="#748EB1" fontSize="11">
        {lang === "en" ? "years" : "jaren"}
      </text>

      {/* what the percentage models cost, against the fixed fee */}
      <path data-chart-area d={gap} fill="#D49A92" fillOpacity="0.13" />

      {/* the four fee models, worst first so the fixed fee draws on top */}
      {[...rows].reverse().map((r) => (
        <path
          key={r.tier}
          data-chart-line
          d={path(r.end)}
          stroke={LINE[r.i]}
          strokeWidth={r.i === 0 ? 2.5 : 1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
        />
      ))}

      {/* five-year markers and end points */}
      <g data-chart-label>
        {rows.map((r) =>
          years.slice(1, -1).map((t) => (
            <circle key={`${r.tier}-${t}`} cx={x(t)} cy={y(at(r.end, t))} r="2" fill="#040D1C" stroke={LINE[r.i]} strokeWidth="1.25" />
          ))
        )}
        <circle cx={X0} cy={y(START)} r="4" fill="#040D1C" stroke="#fff" strokeWidth="1.5" />
        {rows.map((r) => (
          <circle key={r.tier} cx={X1} cy={y(r.end)} r={r.i === 0 ? 4.5 : 3.5} fill={LINE[r.i]} />
        ))}
      </g>

      {/* outcomes, spread out on the right and tied back to their line */}
      {withLabels &&
        rows.map((r, k) => {
          const slot = 62 + k * 62;
          return (
            <g key={r.tier} data-chart-label>
              <path
                d={`M${X1 + 8} ${y(r.end)} H ${X1 + 22} L ${X1 + 40} ${slot - 5} H ${X1 + 50}`}
                stroke={LINE[r.i]}
                strokeOpacity="0.6"
                strokeWidth="1"
              />
              <text x={X1 + 58} y={slot} fontSize="15">
                <tspan fill={LINE[r.i]} fontWeight="600">
                  {r.value}
                </tspan>
                {r.i > 0 && (
                  <tspan dx="12" fill="#D49A92" fontSize="12">
                    {r.delta}
                  </tspan>
                )}
              </text>
              <text x={X1 + 58} y={slot + 18} fill="#9EB3CE" fontSize="12">
                {r.tier}
              </text>
            </g>
          );
        })}
    </>
  );
}

export default function FeeGrowthChart({ className = "" }) {
  const { t, language } = useLanguage();
  const rows = [1, 2, 3, 4].map((n, i) => ({
    i,
    tier: t("fixedFee", `arithmeticRow${n}Tier`),
    value: t("fixedFee", `arithmeticRow${n}Value`),
    delta: t("fixedFee", `arithmeticRow${n}Delta`),
    end: num(t("fixedFee", `arithmeticRow${n}Value`)),
  }));
  const tick = START;
  const max = Math.ceil((rows[0].end * 1.08) / tick) * tick;
  const en = language === "en";
  const startText = en ? `€ ${START}m` : `€ ${START} mln`;
  const alt = en
    ? `Chart: ${startText} over 25 years under four fee models. ${rows.map((r) => `${r.tier}: ${r.value}`).join("; ")}.`
    : `Grafiek: ${startText} over 25 jaar bij vier tariefmodellen. ${rows.map((r) => `${r.tier}: ${r.value}`).join("; ")}.`;
  const caption = en
    ? `Indicative. ${startText} starting wealth, 6% gross return a year, 25 years. Figures from our worked example of the fixed fee.`
    : `Indicatief. ${startText} startvermogen, 6% bruto rendement per jaar, 25 jaar. Cijfers uit onze onderbouwing van de vaste vergoeding.`;

  return (
    <div className={className}>
      <svg viewBox="0 0 760 390" className="hidden w-full overflow-visible sm:block" role="img" aria-label={alt} fill="none">
        <Body rows={rows} max={max} tick={tick} lang={language} withLabels />
      </svg>
      <svg viewBox="0 20 490 370" className="w-full overflow-visible sm:hidden" role="img" aria-label={alt} fill="none">
        <Body rows={rows} max={max} tick={tick} lang={language} withLabels={false} />
      </svg>
      <ul className="mt-6 space-y-3 sm:hidden">
        {rows.map((r) => (
          <li key={r.tier} className="flex items-baseline gap-3 text-[14px]">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ background: LINE[r.i] }} />
            <span className="font-semibold text-white">{r.value}</span>
            <span className="text-navy-300">{r.tier}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 max-w-[70ch] text-[13px] leading-[1.6] text-navy-400">{caption}</p>
    </div>
  );
}
