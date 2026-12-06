'use client';
import React, { useState } from 'react';
import { DateTimePicker } from './Component';

const DatetimePickerDemo = () => {
  const [date, setDate] = useState<Date | undefined>(undefined);
  return <DateTimePicker value={date} onChange={setDate} className="w-[280px]" />;
};

export default DatetimePickerDemo;
