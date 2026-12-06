const pick = (m) => m.default || Object.values(m).find((v) => typeof v === 'function');
import * as M0 from './Demo0';
import * as M1 from './Demo1';
import * as M2 from './Demo2';
import * as M3 from './Demo3';
import * as M4 from './Demo4';
import * as M5 from './Demo5';
import * as M6 from './Demo6';
import * as M7 from './Demo7';
import * as M8 from './Demo8';
const D0 = pick(M0);
const D1 = pick(M1);
const D2 = pick(M2);
const D3 = pick(M3);
const D4 = pick(M4);
const D5 = pick(M5);
const D6 = pick(M6);
const D7 = pick(M7);
const D8 = pick(M8);
export default function Preview() {
  return (
    <div className="space-y-6">
      <div><div className="mb-2 text-xs text-muted-foreground">calendar-cell-indicator-preview</div>{D0 ? <D0 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">calendar-controlled-preview</div>{D1 ? <D1 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">calendar-default-value-preview</div>{D2 ? <D2 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">calendar-disabled-cell-preview</div>{D3 ? <D3 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">calendar-internationalized-preview</div>{D4 ? <D4 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">calendar-preview</div>{D5 ? <D5 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">calendar-unavailable-preview</div>{D6 ? <D6 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">calendar-validation-preview</div>{D7 ? <D7 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">calendar-year-picker-preview</div>{D8 ? <D8 /> : null}</div>
    </div>
  );
}
