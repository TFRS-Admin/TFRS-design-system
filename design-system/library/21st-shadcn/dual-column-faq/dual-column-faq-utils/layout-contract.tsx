// Stand-in: the download left this helper out. A plain padded section wrapper.
import * as React from "react";

type SectionShellProps = React.ComponentPropsWithoutRef<"section"> & { spacingMode?: "section" | "none" };

export const SectionShell = React.forwardRef<HTMLElement, SectionShellProps>(
  ({ spacingMode = "section", className = "", children, ...props }, ref) => (
    <section ref={ref} className={`${spacingMode === "section" ? "px-4 py-16 md:py-24" : ""} ${className}`} {...props}>
      {children}
    </section>
  )
);
SectionShell.displayName = "SectionShell";
