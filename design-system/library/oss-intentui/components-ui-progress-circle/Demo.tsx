"use client"

import { ProgressCircle } from './Component'

export default function ProgressCircleColorDemo() {
  return (
    <div className="flex gap-2">
      <ProgressCircle aria-label="Loading" isIndeterminate className="text-red-500" />
      <ProgressCircle aria-label="Loading" isIndeterminate className="text-blue-500" />
      <ProgressCircle aria-label="Loading" isIndeterminate className="text-warning" />
    </div>
  )
}
