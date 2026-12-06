const pick = (m) => m.default || Object.values(m).find((v) => typeof v === 'function');
import * as M0 from './Demo0';
import * as M1 from './Demo1';
const D0 = pick(M0);
const D1 = pick(M1);
export default function Preview() {
  return (
    <div className="space-y-6">
      <div><div className="mb-2 text-xs text-muted-foreground">description-preview</div>{D0 ? <D0 /> : null}</div>
      <div><div className="mb-2 text-xs text-muted-foreground">description-without-field-preview</div>{D1 ? <D1 /> : null}</div>
    </div>
  );
}
