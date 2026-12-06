"use client";

import ChromaBlurTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const ChromaBlurTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["meadow", "estuary"]}
    renderTransition={({ children, className, transitionKey }) => (
      <ChromaBlurTransition className={className} transitionKey={transitionKey}>
        {children}
      </ChromaBlurTransition>
    )}
  />
);

export default ChromaBlurTransitionDemo;
