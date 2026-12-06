// Stand-in for next/link (this viewer is not a Next.js app): a plain anchor.
import * as React from "react";
export default function Link({ href, children, prefetch, scroll, replace, ...rest }: any) {
  return <a href={typeof href === "string" ? href : href?.pathname ?? "#"} {...rest}>{children}</a>;
}
