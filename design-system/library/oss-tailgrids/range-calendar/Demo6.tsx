"use client";

import { RangeCalendar } from './Component';

export default function RangeCalendarInvalidPreview() {
  return (
    <div className="flex justify-center p-6">
      <RangeCalendar aria-label="Invalid range" isInvalid />
    </div>
  );
}
