export default function GalleryItem({ src, alt, caption, variant }) {
  const aspect = variant === "tall" ? "aspect-[4/5]" : variant === "wide" ? "aspect-[4/3] sm:aspect-[16/9]" : "aspect-[4/3]";
  const span = variant === "wide" ? "sm:col-span-2" : "";

  return (
    <div className={`group ${span}`}>
      <div className={`frame ${aspect} rounded-sm`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover saturate-[0.92] transition-transform duration-500 ease-premium group-hover:scale-[1.045]"
        />
      </div>
      <p className="mt-sp-3 text-[0.85rem] font-medium text-ink-soft">{caption}</p>
    </div>
  );
}
