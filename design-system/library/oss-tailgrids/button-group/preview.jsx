const pick = (m) => m.default || Object.values(m).find((v) => typeof v === 'function');
import * as M0 from './Demo0';
import * as M1 from './Demo1';
import * as M2 from './Demo2';
import * as M3 from './Demo3';
const D0 = pick(M0);
const D1 = pick(M1);
const D2 = pick(M2);
const D3 = pick(M3);
export default function Preview() {
  return (
    <div className="space-y-6">
      <div><div className="mb-2 text-xs text-muted-foreground">button-group-custom-preview</div>{D0 ? <D0 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">button-group-preview</div>{D1 ? <D1 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">button-group-sizes-preview</div>{D2 ? <D2 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">button-group-variants-preview</div>{D3 ? <D3 /> : null}</div>
    </div>
  );
}
