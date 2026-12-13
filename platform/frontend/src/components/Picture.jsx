/**
 * src/components/Picture.jsx
 * Imagem responsiva AVIF + WebP gerada pelo pipeline scripts/images.mjs.
 */
import imagesManifest from '../content/images.json';

export default function Picture({
  slug,
  alt,
  sizes = '(max-width: 768px) 100vw, 600px',
  priority = false,
  className = '',
  imgClassName = '',
  style,
}) {
  const entry = imagesManifest[slug];
  if (!entry) return null;

  const { w, h, widths, lqip } = entry;
  const maxW = widths[widths.length - 1];
  const avifSet = widths.map((width) => `/img/${slug}-${width}.avif ${width}w`).join(', ');
  const webpSet = widths.map((width) => `/img/${slug}-${width}.webp ${width}w`).join(', ');

  const placeholderStyle = lqip
    ? {
        backgroundImage: `url(${lqip})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        ...style,
      }
    : style;

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={avifSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSet} sizes={sizes} />
      <img
        src={`/img/${slug}-${maxW}.webp`}
        alt={alt}
        width={w}
        height={h}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={imgClassName}
        style={placeholderStyle}
      />
    </picture>
  );
}
