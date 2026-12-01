/*
 * One responsive photo, always shown whole: the frame takes the photo's own
 * proportions, so nothing is cropped at any screen size. Natural colour, toned
 * down a touch so the set sits calmly next to the navy and rosewood.
 */
export default function Photo({ photo, lang = "nl", className = "", sizes = "(min-width: 1024px) 960px, 100vw", eager = false, ...rest }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl bg-warm-gray-200 ${className}`}
      style={{ aspectRatio: photo.ratio }}
      {...rest}
    >
      <img
        src={photo.src(1400)}
        srcSet={`${photo.src(700)} 700w, ${photo.src(1400)} 1400w, ${photo.src(2000)} 2000w`}
        sizes={sizes}
        alt={photo.alt[lang] || photo.alt.nl}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block h-full w-full object-cover"
        style={{ filter: "saturate(0.88) contrast(1.02)" }}
      />
    </div>
  );
}
