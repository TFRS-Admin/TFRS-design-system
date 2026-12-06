"use client";

import ShaderRevealPushTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const ShaderRevealPushTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["alpine", "forest"]}
    renderTransition={({ children, className, transitionKey }) => (
      <ShaderRevealPushTransition
        className={className}
        transitionKey={transitionKey}
      >
        {children}
      </ShaderRevealPushTransition>
    )}
  />
);

export default ShaderRevealPushTransitionDemo;
