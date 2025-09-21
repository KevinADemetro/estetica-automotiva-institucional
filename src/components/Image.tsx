function Image({
  path,
  alt,
  className,
}: {
  path: string;
  alt: string;
  className?: string;
}) {
  return (
    <picture>
      <source srcSet={`${path}-lg.webp`} media="(min-width: 1024px)" type="image/webp" />
      <source srcSet={`${path}-md.webp`} media="(min-width: 768px)" type="image/webp" />
      <source srcSet={`${path}-sm.webp`} media="(min-width: 640px)" type="image/webp" />
      <img src={`${path}-mobile.webp`} alt={alt} className={className} />
    </picture>
  );
}

export default Image;
