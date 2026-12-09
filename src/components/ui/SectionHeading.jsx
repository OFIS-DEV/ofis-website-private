import AnimatedSection from "../animation/AnimatedSection";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className = "",
}) {
  // Left-aligned headings sit directly above their text, so they carry their own space below.
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left mb-8";

  return (
    <AnimatedSection className={`max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`eyebrow ${
            light ? "text-rosewood" : "text-rosewood-deep"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`display mt-4 text-[clamp(2.1rem,3.8vw,3.4rem)] text-balance ${
          light ? "text-white" : "text-midnight"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-6 text-lg leading-relaxed ${
            light ? "text-navy-200" : "text-warm-gray-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </AnimatedSection>
  );
}
