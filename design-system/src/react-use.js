// React 18 has no use(); parts written for React 19 import it from "react". This module adds a stand-in and re-exports everything else.
import * as R from 'react';
export * from 'react';
const P = R.createContext(null).Provider.$$typeof;
export { default } from 'react';
const settled = new WeakMap();
export const use = R.use || ((x) => {
  if (x && typeof x.then === 'function') {
    const s = settled.get(x);
    if (s) { if (s.error) throw s.error; return s.value; }
    const rec = {}; settled.set(x, rec);
    x.then((v) => { rec.value = v; }, (e) => { rec.error = e; });
    throw x;
  }
  return R.useContext(x);
});

// React 19 lets a context be rendered as its own provider (<Ctx value={...}>). React 18 needs the context to look like a provider.
export function createContext(v) {
  const c = R.createContext(v);
  try { c._context = c; c.$$typeof = P; } catch (e) { /* ignore */ }
  return c;
}

// React 19's useActionState, for React 18: runs the action, keeps the last result and a pending flag.
export const useActionState = R.useActionState || ((action, initial) => {
  const [state, setState] = R.useState(initial);
  const [pending, setPending] = R.useState(false);
  const run = R.useCallback(async (payload) => { setPending(true); try { setState(await action(state, payload)); } finally { setPending(false); } }, [action, state]);
  return [state, run, pending];
});
