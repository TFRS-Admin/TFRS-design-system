"use client";

import SdfCircleTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const SdfCircleTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["dawn", "glacier"]}
    renderTransition={({ children, className, transitionKey }) => (
      <SdfCircleTransition className={className} transitionKey={transitionKey}>
        {children}
      </SdfCircleTransition>
    )}
  />
);

export default SdfCircleTransitionDemo;
