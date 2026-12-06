const pick = (m) => m.default || Object.values(m).find((v) => typeof v === 'function');
import * as M0 from './Demo0';
import * as M1 from './Demo1';
import * as M2 from './Demo2';
import * as M3 from './Demo3';
import * as M4 from './Demo4';
import * as M5 from './Demo5';
import * as M6 from './Demo6';
import * as M7 from './Demo7';
const D0 = pick(M0);
const D1 = pick(M1);
const D2 = pick(M2);
const D3 = pick(M3);
const D4 = pick(M4);
const D5 = pick(M5);
const D6 = pick(M6);
const D7 = pick(M7);
export default function Preview() {
  return (
    <div className="space-y-6">
      <div><div className="mb-2 text-xs text-muted-foreground">avatar-group-preview</div>{D0 ? <D0 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">avatar-group-with-count</div>{D1 ? <D1 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">avatar-label-preview</div>{D2 ? <D2 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">avatar-preview</div>{D3 ? <D3 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">avatar-sizes-preview</div>{D4 ? <D4 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">avatar-status-indicator-preview</div>{D5 ? <D5 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">avatar-status-with-indicator-animation</div>{D6 ? <D6 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">data</div>{D7 ? <D7 /> : null}</div>
    </div>
  );
}
