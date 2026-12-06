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
import * as M9 from './Demo9';
import * as M10 from './Demo10';
import * as M11 from './Demo11';
import * as M12 from './Demo12';
import * as M13 from './Demo13';
const D0 = pick(M0);
const D1 = pick(M1);
const D2 = pick(M2);
const D3 = pick(M3);
const D4 = pick(M4);
const D5 = pick(M5);
const D6 = pick(M6);
const D7 = pick(M7);
const D8 = pick(M8);
const D9 = pick(M9);
const D10 = pick(M10);
const D11 = pick(M11);
const D12 = pick(M12);
const D13 = pick(M13);
export default function Preview() {
  return (
    <div className="space-y-6">
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-availability-preview</div>{D0 ? <D0 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-basic-preview</div>{D1 ? <D1 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-basic-usage-preview</div>{D2 ? <D2 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-confirm-preview</div>{D3 ? <D3 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-constraints-preview</div>{D4 ? <D4 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-controlled-preview</div>{D5 ? <D5 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-datetime-preview</div>{D6 ? <D6 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-disabled-preview</div>{D7 ? <D7 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-international-preview</div>{D8 ? <D8 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-minimum-notice-preview</div>{D9 ? <D9 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-service-preview</div>{D10 ? <D10 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-uncontrolled-preview</div>{D11 ? <D11 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-validation-preview</div>{D12 ? <D12 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">date-picker-weekday-preview</div>{D13 ? <D13 /> : null}</div>
    </div>
  );
}
