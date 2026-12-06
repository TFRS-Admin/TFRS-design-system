"use client";

import ShaderRevealLumaTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const ShaderRevealLumaTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["cinema", "supper"]}
    renderTransition={({ children, className, transitionKey }) => (
      <ShaderRevealLumaTransition
        className={className}
        transitionKey={transitionKey}
      >
        {children}
      </ShaderRevealLumaTransition>
    )}
  />
);

export default ShaderRevealLumaTransitionDemo;
