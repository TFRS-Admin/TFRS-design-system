import React from "react";
export default function Link({ href, children, ...r }) { return <a href={typeof href === "string" ? href : "#"} {...r}>{children}</a>; }
