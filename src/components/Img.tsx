import { images, srcSet, src, type ImgName } from "@/lib/images";

type Props = {
  name: ImgName;
  alt: string;
  /** `sizes` attribute — keep it honest, it decides which file is downloaded */
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  id?: string;
};

/** Responsive <picture>: AVIF → WebP, intrinsic size, blurred placeholder. */
export function Img({ name, alt, sizes = "100vw", className, imgClassName = "", priority, id }: Props) {
  const m = images[name];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet(name, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(name, "webp")} sizes={sizes} />
      <img
        id={id}
        src={src(name)}
        alt={alt}
        width={m.w}
        height={m.h}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        draggable={false}
        className={`h-full w-full object-cover ${imgClassName}`}
        style={{ backgroundImage: `url(${m.blur})`, backgroundSize: "cover" }}
      />
    </picture>
  );
}
