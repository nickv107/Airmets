import Image from "next/image";

type CoverImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
};

export function CoverImage({ src, alt, width, height, sizes }: CoverImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
    />
  );
}
