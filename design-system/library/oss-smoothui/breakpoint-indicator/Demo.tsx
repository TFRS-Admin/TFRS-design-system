"use client";

import BreakpointIndicator from './Component';

export default function BreakpointIndicatorDemo() {
  return (
    <div className="relative mx-auto h-52 w-full max-w-2xl">
      <BreakpointIndicator
        className="origin-top-left scale-[1.35]"
        enabled
        fixed={false}
        position="top-left"
        showRuler
      />
    </div>
  );
}
