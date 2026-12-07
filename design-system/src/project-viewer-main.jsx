import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ProjectView } from './showcase/project-view';
import './viewer-shims';

// One-project viewer. Started by the generated entry that scripts/project-design.mjs writes: it passes in one project's
// design folder (project.json, picks.json, systems/*) and ONLY the library parts that project picked.
// previews: { 'source/folder': () => import(preview.jsx) }, metas: { 'source/folder': meta.json }, systems: [{ id, system, css }]
export function mountProject({ project, picks, systems, previews, metas }) {
  const themes = systems.map((s) => {
    const scope = `html[data-theme="${s.id}"]`;
    return s.css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/:root\s*\{/g, `${scope} {`).replace(/\.dark\s*\{/g, `${scope}.dark, ${scope} .dark {`);
  });
  const tag = document.createElement('style'); tag.textContent = themes.join('\n'); document.head.appendChild(tag);

  const ids = [...new Set((picks.slots || []).flatMap((s) => [s.pick, ...(s.alternates || [])]).filter(Boolean))];
  const saved = ids.filter((id) => previews[id]).map((id) => {
    const [source, folder] = id.split('/');
    const Preview = React.lazy(previews[id]);
    return { source, folder, meta: metas[id] || {}, Preview };
  });
  const sys = systems.map((s) => ({ id: s.id, ...s.system }));

  function Viewer() {
    const [dark, setDark] = React.useState(() => !!window.matchMedia?.('(prefers-color-scheme: dark)').matches);
    React.useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);
    const [theme, setTheme] = React.useState(project.defaultSystem || systems[0]?.id);
    React.useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
    return (
      <TooltipProvider delayDuration={200}>
        <Toaster />
        <ProjectView
          project={project} saved={saved} systems={sys} slots={picks.slots || []}
          actions={<>{systems.length > 1 && (
            <label className="flex items-center gap-2 text-sm text-muted-foreground">Colors
              <select value={theme} onChange={(ev) => setTheme(ev.target.value)} className="h-8 rounded-md border border-input bg-background px-2 text-sm text-foreground" aria-label="Show parts in this design system's colors">
                {systems.map((s) => <option key={s.id} value={s.id}>{s.system.name || s.id}</option>)}
              </select>
            </label>)}
            <Button variant="ghost" size="icon" onClick={() => setDark((d) => !d)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>{dark ? <Sun className="size-4" /> : <Moon className="size-4" />}</Button></>}
        />
      </TooltipProvider>
    );
  }
  ReactDOM.createRoot(document.getElementById('root')).render(<Viewer />);
}
