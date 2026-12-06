"use client";

import OrganicMergeTransition from './Component';
import { TransitionDemoFrame } from "./transition-demo-frame";

const OrganicMergeTransitionDemo = () => (
  <TransitionDemoFrame
    artwork={["forest", "terraces"]}
    renderTransition={({ children, className, transitionKey }) => (
      <OrganicMergeTransition
        className={className}
        transitionKey={transitionKey}
      >
        {children}
      </OrganicMergeTransition>
    )}
  />
);

export default OrganicMergeTransitionDemo;
