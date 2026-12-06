"use client";

import WarpedCircleTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const WarpedCircleTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["yoga", "canyon"]}
    renderTransition={({ children, className, transitionKey }) => (
      <WarpedCircleTransition
        className={className}
        transitionKey={transitionKey}
      >
        {children}
      </WarpedCircleTransition>
    )}
  />
);

export default WarpedCircleTransitionDemo;
