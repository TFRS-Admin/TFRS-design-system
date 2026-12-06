import * as M from './Component';
export default function Preview() { return <div className="p-4 text-sm text-muted-foreground">Building blocks only (the repo has no stand-alone example for them): {Object.keys(M).join(', ')}</div>; }
