import React from 'react';

type ImageFormat = 'webp' | 'avif' | 'jpg' | 'png';

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  lazy?: boolean;
  formats?: ImageFormat[];
  sizes?: string;
}

/**
 * Generates responsive image srcset with WebP and AVIF formats served via progressive enhancement.
 */
export function getImageSrcSet(basePath: string, formats: ImageFormat[] = ['avif', 'webp', 'jpg']): string {
  const withoutExt = basePath.replace(/\.(jpg|jpeg|png|webp|avif)$/i, '');
  const parts: string[] = [];
  for (const fmt of formats) {
    parts.push(`/products/${withoutExt.split('/').pop()}.${fmt}`);
  }
  return parts.join(', ');
}

export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  lazy = true,
  sizes,
  className,
  style,
  ...rest
}: OptimizedImageProps) {
  const withoutExt = src.replace(/\.(jpg|jpeg|png)$/i, '');
  const baseName = withoutExt.split('/').pop() || src;
  const srcSet = [
    `/products/${baseName}.avif`,
    `/products/${baseName}.webp`,
    src,
  ].join(', ');

  return (
    <img
      src={src}
      srcSet={srcSet}
      alt={alt}
      width={width}
      height={height}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      sizes={sizes}
      className={className}
      style={style}
      {...rest}
    />
  );
}