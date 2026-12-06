"use client";

import ShaderRevealStripesTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const ShaderRevealStripesTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["terraces", "river"]}
    renderTransition={({ children, className, transitionKey }) => (
      <ShaderRevealStripesTransition
        className={className}
        transitionKey={transitionKey}
      >
        {children}
      </ShaderRevealStripesTransition>
    )}
  />
);

export default ShaderRevealStripesTransitionDemo;
