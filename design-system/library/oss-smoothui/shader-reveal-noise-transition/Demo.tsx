"use client";

import ShaderRevealNoiseTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const ShaderRevealNoiseTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["wind", "alpine"]}
    renderTransition={({ children, className, transitionKey }) => (
      <ShaderRevealNoiseTransition
        className={className}
        transitionKey={transitionKey}
      >
        {children}
      </ShaderRevealNoiseTransition>
    )}
  />
);

export default ShaderRevealNoiseTransitionDemo;
