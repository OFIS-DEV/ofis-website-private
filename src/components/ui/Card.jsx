import { Link } from "react-router";

export default function Card({
  icon,
  title,
  description,
  href,
  ctaText = "Meer informatie",
  accentTop = false,
  className = "",
  children,
}) {
  const content = (
    <div
      className={`bg-white border border-midnight/10 rounded-2xl p-8 lg:p-10 transition-colors duration-300 hover:border-midnight/30 h-full flex flex-col ${
        accentTop ? "" : ""
      } ${className}`}
    >
      {icon && <div className="mb-6 text-gold-700">{icon}</div>}
      {title && (
        <h3 className="text-[22px] lg:text-[26px] text-midnight mb-4">
          {title}
        </h3>
      )}
      {description && (
        <p className="text-warm-gray-500 leading-relaxed grow">
          {description}
        </p>
      )}
      {children}
      {href && (
        <div className="mt-8">
          <span className="text-[15px] font-semibold text-midnight underline decoration-rosewood-deep decoration-1 underline-offset-[6px] group-hover:decoration-2">
            {ctaText}
          </span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link to={href} className="group block h-full">
        {content}
      </Link>
    );
  }

  return content;
}
