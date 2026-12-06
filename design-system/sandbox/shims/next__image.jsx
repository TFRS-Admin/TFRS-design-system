import React from "react";
export default function Image({ src, alt, width, height, fill, priority, ...r }) { return <img src={typeof src === "string" ? src : src && src.src} alt={alt} width={width} height={height} {...r} />; }
