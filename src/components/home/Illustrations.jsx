/*
 * Line illustrations for the home page. All drawn in code so they stay sharp,
 * weigh nothing, and can be animated part by part with GSAP.
 * Strokes that should "draw on" carry data-draw and pathLength="1".
 */

const INK = "#0A182D";
const ROSE = "#814942";
const ROSE_LIGHT = "#D49A92";

const draw = { "data-draw": "", pathLength: 1, strokeDasharray: 1 };

/* Loose pieces that come together into one composed whole (the "meubelboulevard" argument). */
export function Fragments({ className = "" }) {
  // Each tile's resting place, plus where it starts out (dx, dy, rotation).
  const tiles = [
    { x: 40, y: 30, w: 110, h: 70, from: [-46, -34, -14] },
    { x: 158, y: 30, w: 62, h: 70, from: [58, -48, 18] },
    { x: 228, y: 30, w: 72, h: 150, from: [84, 22, 9], accent: true },
    { x: 40, y: 108, w: 62, h: 72, from: [-70, 40, 12] },
    { x: 110, y: 108, w: 110, h: 72, from: [10, 74, -10] },
  ];
  return (
    <svg viewBox="-40 -40 420 290" className={className} aria-hidden="true" fill="none">
      {tiles.map((t, i) => (
        <rect
          key={i}
          data-frag
          data-from={t.from.join(",")}
          x={t.x}
          y={t.y}
          width={t.w}
          height={t.h}
          rx="10"
          fill={t.accent ? ROSE_LIGHT : "none"}
          fillOpacity={t.accent ? 0.35 : 0}
          stroke={t.accent ? ROSE : INK}
          strokeWidth="1.5"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      ))}
      <rect
        data-frag-frame
        x="26"
        y="16"
        width="288"
        height="178"
        rx="18"
        stroke={ROSE}
        strokeWidth="1.5"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset="1"
      />
    </svg>
  );
}

/* Three small marks, one per investment belief. */
export function BeliefMark({ index, className = "" }) {
  const common = { stroke: INK, strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true" fill="none">
      {index === 0 && (
        <>
          {/* Risk measured against a goal: a path that lands on its target */}
          <circle cx="72" cy="26" r="16" {...common} {...draw} />
          <circle cx="72" cy="26" r="8" {...common} {...draw} />
          <path d="M8 84 C 26 80, 34 56, 48 50 S 64 34, 72 26" {...common} stroke={ROSE} {...draw} />
          <circle cx="72" cy="26" r="3" fill={ROSE} data-pop />
        </>
      )}
      {index === 1 && (
        <>
          {/* Cost erosion: the same amount, a little less each year */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <path d={`M12 ${22 + i * 18} H ${84 - i * 14}`} {...common} strokeWidth="6" {...draw} />
              {i > 0 && (
                <path
                  d={`M${90 - i * 14} ${22 + i * 18} H 84`}
                  stroke={ROSE}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeOpacity="0.45"
                  {...draw}
                />
              )}
            </g>
          ))}
        </>
      )}
      {index === 2 && (
        <>
          {/* Behaviour: the nervous line and the steady one */}
          <path d="M8 40 L20 22 L30 52 L42 18 L52 48 L62 26 L74 44 L88 30" {...common} {...draw} />
          <path d="M8 72 C 30 70, 60 68, 88 62" {...common} stroke={ROSE} strokeWidth="2.5" {...draw} />
        </>
      )}
    </svg>
  );
}

/* Three pillars as three overlapping circles; the active one is filled. */
export function PillarRings({ active = 0, className = "" }) {
  const rings = [
    { cx: 100, cy: 78 },
    { cx: 66, cy: 136 },
    { cx: 134, cy: 136 },
  ];
  return (
    <svg viewBox="0 0 200 210" className={className} aria-hidden="true" fill="none">
      {rings.map((r, i) => (
        <circle
          key={i}
          cx={r.cx}
          cy={r.cy}
          r="58"
          stroke={active === i ? ROSE : INK}
          strokeWidth="1.5"
          fill={ROSE_LIGHT}
          style={{
            fillOpacity: active === i ? 0.4 : 0,
            transition: "fill-opacity .5s cubic-bezier(.16,1,.3,1), stroke .3s",
          }}
        />
      ))}
      <circle cx="100" cy="117" r="4" fill={INK} />
    </svg>
  );
}
