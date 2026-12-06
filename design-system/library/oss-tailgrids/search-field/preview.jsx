const pick = (m) => m.default || Object.values(m).find((v) => typeof v === 'function');
import * as M0 from './Demo0';
const D0 = pick(M0);
export default function Preview() {
  return (
    <div className="space-y-6">
      <div><div className="mb-2 text-xs text-muted-foreground">field-with-search-field-preview</div>{D0 ? <D0 /> : null}</div>
    </div>
  );
}
