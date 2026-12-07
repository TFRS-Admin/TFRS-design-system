import * as M from './Component';
const C = M.default || Object.values(M).find((v) => typeof v === 'function');
export default function Preview() { return <div className="relative min-h-[420px]"><C /></div>; }
