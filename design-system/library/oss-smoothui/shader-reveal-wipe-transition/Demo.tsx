"use client";

import ShaderRevealWipeTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const ShaderRevealWipeTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["coast", "dawn"]}
    renderTransition={({ children, className, transitionKey }) => (
      <ShaderRevealWipeTransition
        className={className}
        transitionKey={transitionKey}
      >
        {children}
      </ShaderRevealWipeTransition>
    )}
  />
);

export default ShaderRevealWipeTransitionDemo;
