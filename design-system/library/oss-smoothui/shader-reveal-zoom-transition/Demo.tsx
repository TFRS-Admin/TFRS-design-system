"use client";

import ShaderRevealZoomTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const ShaderRevealZoomTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["cove", "terracotta"]}
    renderTransition={({ children, className, transitionKey }) => (
      <ShaderRevealZoomTransition
        className={className}
        transitionKey={transitionKey}
      >
        {children}
      </ShaderRevealZoomTransition>
    )}
  />
);

export default ShaderRevealZoomTransitionDemo;
