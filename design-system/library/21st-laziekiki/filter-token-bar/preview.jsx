import * as React from 'react';
import { FilterBar } from './Component';

const Ring = ({ progress = 0 }) => {
  const r = 5, c = 8, a = Math.min(progress, 0.999) * 2 * Math.PI;
  const px = c + r * Math.sin(a), py = c - r * Math.cos(a);
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx={c} cy={c} r={r} stroke="currentColor" strokeWidth="1.5" opacity=".85" />
      {progress >= 1 && <circle cx={c} cy={c} r={r} fill="currentColor" />}
      {progress > 0 && progress < 1 && <path d={`M${c} ${c} L${c} ${c - r} A${r} ${r} 0 ${progress > 0.5 ? 1 : 0} 1 ${px.toFixed(2)} ${py.toFixed(2)} Z`} fill="currentColor" />}
    </svg>
  );
};
const Initials = ({ t }) => <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[9px] font-semibold text-primary-foreground">{t}</span>;
const Dot = () => <span className="inline-block h-2.5 w-2.5 rounded-full bg-current opacity-70" />;
const ops = [{ value: 'is', label: 'is' }, { value: 'is_not', label: 'is not' }, { value: 'is_any', label: 'is any of', multi: true }];
let tries = 0;
const fields = [
  { id: 'status', label: 'Status', icon: <Ring progress={0.6} />, operators: ops, options: [
    { value: 'todo', label: 'Todo', glyph: <Ring progress={0} /> }, { value: 'in_progress', label: 'In Progress', glyph: <Ring progress={0.45} /> },
    { value: 'in_review', label: 'In Review', glyph: <Ring progress={0.75} /> }, { value: 'done', label: 'Done', glyph: <Ring progress={1} /> }] },
  { id: 'priority', label: 'Priority', icon: <Dot />, operators: ops, options: [
    { value: 'urgent', label: 'Urgent' }, { value: 'high', label: 'High' }, { value: 'medium', label: 'Medium' }, { value: 'low', label: 'Low' }] },
  { id: 'assignee', label: 'Assignee', icon: <Dot />, operators: ops, loadOptions: async (q) => {
    await new Promise((r) => setTimeout(r, 400));
    const p = [['u1', 'Travis', 'TR'], ['u2', 'Dispatcher', 'DI'], ['u3', 'Installer', 'IN']].map(([value, label, t]) => ({ value, label, glyph: <Initials t={t} /> }));
    return q ? p.filter((x) => x.label.toLowerCase().includes(q.toLowerCase())) : p; } },
  { id: 'label', label: 'Label', icon: <Dot />, operators: [{ value: 'is_any', label: 'is any of', multi: true }, { value: 'is_none', label: 'is none of', multi: true }], loadOptions: async () => {
    await new Promise((r) => setTimeout(r, 400)); tries += 1; if (tries === 1) throw new Error('network');
    return ['bug', 'feature', 'needs triage'].map((l) => ({ value: l, label: l })); } },
];
export default function Preview() {
  const [f, setF] = React.useState([
    { id: 's1', field: 'status', operator: 'is_any', values: ['in_progress', 'in_review'] },
    { id: 's2', field: 'priority', operator: 'is', values: ['high'] },
  ]);
  return <div className="flex min-h-[300px] w-full items-start justify-center p-6"><div className="w-full max-w-2xl"><FilterBar fields={fields} value={f} onChange={setF} aria-label="Issue filters" /></div></div>;
}
