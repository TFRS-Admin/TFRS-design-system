"use client";

import { Switch } from './Component';

export default function SwitchBasicPreview() {
  return (
    <div className="flex items-center gap-4">
      <Switch defaultSelected>Enable Feature X</Switch>
    </div>
  );
}
