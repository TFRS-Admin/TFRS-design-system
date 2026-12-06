import { FilesystemItem } from './Component';
const nodes = [{ name: 'Vendors', nodes: [
  { name: 'Whelen', nodes: [{ name: '2026-price-list.xlsx' }, { name: 'MAP-policy.pdf' }] },
  { name: 'Setina', nodes: [{ name: 'catalog.csv' }, { name: 'Archive', nodes: [] }] },
  { name: 'Unassigned', nodes: [] },
  { name: 'notes.txt' },
] }];
export default function Preview() {
  return (
    <div className="grid gap-8 p-4 sm:grid-cols-2">
      <div><p className="mb-2 text-xs uppercase tracking-wide text-gray-500">Plain</p><ul>{nodes.map((n) => <FilesystemItem node={n} key={n.name} />)}</ul></div>
      <div><p className="mb-2 text-xs uppercase tracking-wide text-gray-500">Animated</p><ul>{nodes.map((n) => <FilesystemItem node={n} key={n.name} animated />)}</ul></div>
    </div>
  );
}
