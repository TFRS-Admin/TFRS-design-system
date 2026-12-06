"use client";

import SdfBlobTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const SdfBlobTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["supper", "cinema"]}
    renderTransition={({ children, className, transitionKey }) => (
      <SdfBlobTransition className={className} transitionKey={transitionKey}>
        {children}
      </SdfBlobTransition>
    )}
  />
);

export default SdfBlobTransitionDemo;
