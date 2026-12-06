// Stand-in for next/image (this viewer is not a Next.js app): a plain img with the same props the part uses.
import * as React from "react";

type Props = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string; width?: number; height?: number; priority?: boolean };

export default function Image({ src, alt, width, height, priority, ...rest }: Props) {
  return <img src={src} alt={alt} width={width} height={height} loading={priority ? "eager" : "lazy"} style={{ height: "auto", maxWidth: "100%" }} {...rest} />;
}
