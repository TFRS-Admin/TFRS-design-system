import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { LibraryView } from './showcase/library';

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

import * as RAC from 'react-aria-components';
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

// Anything saved as library/<source>/<name>/{meta.json, preview.jsx} and systems/<name>/system.json shows up here on the next build.
const previews = import.meta.glob('../library/*/*/preview.jsx');
const metas = import.meta.glob('../library/*/*/meta.json', { eager: true, import: 'default' });
const sysFiles = import.meta.glob('../systems/*/system.json', { eager: true, import: 'default' });

const saved = Object.keys(previews).map((file) => {
  const [, source, folder] = file.match(/library\/([^/]+)\/([^/]+)\//);
  const meta = metas[`../library/${source}/${folder}/meta.json`] || {};
  const Preview = React.lazy(() => previews[file]());
  return { source, folder, meta, Preview };
}).sort((a, b) => `${a.source}/${a.folder}`.localeCompare(`${b.source}/${b.folder}`));
const systems = Object.entries(sysFiles).map(([file, s]) => ({ id: file.split('/')[2], ...s }));

function Viewer() {
  const [dark, setDark] = React.useState(() => !!window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  React.useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);
  return (
    <TooltipProvider delayDuration={200}>
      <Toaster />
      <LibraryView saved={saved} systems={systems} actions={<Button variant="ghost" size="icon" onClick={() => setDark((d) => !d)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>{dark ? <Sun className="size-4" /> : <Moon className="size-4" />}</Button>} />
    </TooltipProvider>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Viewer />);
