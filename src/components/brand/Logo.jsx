import { WORDMARK_PATHS, WORDMARK_VIEWBOX, MONOGRAM_VIEWBOX } from "./logoPaths";

export function Wordmark({ className = "", title = "Orchestra" }) {
  return (
    <svg
      viewBox={WORDMARK_VIEWBOX}
      className={className}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      {WORDMARK_PATHS.map((d, i) => (
        <path key={i} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}

export function Monogram({ className = "", title, ...rest }) {
  return (
    <svg
      viewBox={MONOGRAM_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <path d={WORDMARK_PATHS[7]} fill="currentColor" />
    </svg>
  );
}

export const MONOGRAM_PATH = WORDMARK_PATHS[7];
