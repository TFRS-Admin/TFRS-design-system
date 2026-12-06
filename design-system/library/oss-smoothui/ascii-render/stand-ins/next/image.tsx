// Stand-in for next/image (this viewer is not a Next.js app): a plain img. "fill" makes it cover its positioned parent, like Next does.
import * as React from "react";
export default function Image({ src, alt, width, height, priority, fill, sizes, quality, placeholder, blurDataURL, style, ...rest }: any) {
  const s = fill ? { position: "absolute" as const, inset: 0, width: "100%", height: "100%", ...style } : { height: "auto", maxWidth: "100%", ...style };
  return <img src={typeof src === "string" ? src : src?.src} alt={alt} width={fill ? undefined : width} height={fill ? undefined : height} loading={priority ? "eager" : "lazy"} style={s} {...rest} />;
}
