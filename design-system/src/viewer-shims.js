// Lets parts written for React 19 run on React 18. Shared by the full viewer (viewer.jsx) and the one-project viewer (project-viewer-main.jsx).
import React from 'react';
import * as RAC from 'react-aria-components';
// React 18 has no use(); some parts (written for React 19) call it with a promise or a context. This stand-in covers both.
if (!React.use) {
  const settled = new WeakMap();
  React.use = (x) => {
    if (x && typeof x.then === 'function') {
      const s = settled.get(x);
      if (s) { if (s.error) throw s.error; return s.value; }
      const rec = {}; settled.set(x, rec);
      x.then((v) => { rec.value = v; rec.done = true; }, (e) => { rec.error = e; rec.done = true; });
      throw x;
    }
    return React.useContext(x);
  };
}

// React 19 lets a context be rendered as its own provider (<Ctx value={...}>). Make every context created after this point do the same on React 18.
{
  const P = React.createContext(null).Provider.$$typeof;
  const orig = React.createContext;
  React.createContext = (v) => { const c = orig(v); try { c._context = c; c.$$typeof = P; } catch (e) { /* ignore */ } return c; };
  // contexts that react-aria-components created before this point (TabsContext, ButtonContext, ...)
  for (const v of Object.values(RAC)) {
    if (v && typeof v === 'object' && v.Provider && v.Consumer && v.$$typeof !== P) { try { v._context = v; v.$$typeof = P; } catch (e) { /* ignore */ } }
  }
}

