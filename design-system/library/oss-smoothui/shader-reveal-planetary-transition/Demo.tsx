"use client";

import ShaderRevealPlanetaryTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const ShaderRevealPlanetaryTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["glacier", "coast"]}
    renderTransition={({ children, className, transitionKey }) => (
      <ShaderRevealPlanetaryTransition
        className={className}
        transitionKey={transitionKey}
      >
        {children}
      </ShaderRevealPlanetaryTransition>
    )}
  />
);

export default ShaderRevealPlanetaryTransitionDemo;
