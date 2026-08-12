export default function GalleryItem({ src, alt, caption, variant }) {
  const classes = ["gallery-item", variant].filter(Boolean).join(" ");
  return (
    <div className={classes}>
      <div className="frame">
        <img src={src} alt={alt} loading="lazy" />
      </div>
      <p className="cap">{caption}</p>
    </div>
  );
}
