// Shared layout primitives for the redesigned home page.
export function Container({ className = "", children }) {
  return (
    <div className={`mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-14 ${className}`}>
      {children}
    </div>
  );
}

// A small label that names the section's subject. Sentence case, no tracking tricks.
export function Kicker({ children, tone = "dark", className = "" }) {
  const color = tone === "dark" ? "text-rosewood" : "text-rosewood-deep";
  return (
    <p className={`text-[15px] font-semibold ${color} ${className}`}>{children}</p>
  );
}

export function ArrowLink({ href, to, children, tone = "dark", as: As = "a", ...rest }) {
  const color = tone === "dark" ? "text-white decoration-rosewood" : "text-midnight decoration-rosewood-deep";
  const props = to ? { to } : { href };
  return (
    <As
      {...props}
      {...rest}
      className={`group inline-flex items-baseline gap-2 text-[16px] font-semibold underline underline-offset-[6px] decoration-1 transition-[text-decoration-color,color] duration-200 hover:decoration-2 ${color}`}
    >
      {children}
    </As>
  );
}
