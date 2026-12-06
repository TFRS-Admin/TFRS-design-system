"use client";

import RadialCirclesTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const RadialCirclesTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["estuary", "cove"]}
    renderTransition={({ children, className, transitionKey }) => (
      <RadialCirclesTransition
        className={className}
        transitionKey={transitionKey}
      >
        {children}
      </RadialCirclesTransition>
    )}
  />
);

export default RadialCirclesTransitionDemo;
