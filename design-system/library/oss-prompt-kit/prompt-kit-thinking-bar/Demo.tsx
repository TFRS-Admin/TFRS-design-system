"use client"

import { ThinkingBar } from './Component'

export function ThinkingBarInteractive() {
  return (
    <ThinkingBar
      text="Deep reasoning in progress"
      stopLabel="Skip thinking"
      onStop={() => console.log("Skip thinking")}
      onClick={() => console.log("Expand reasoning details")}
    />
  )
}
