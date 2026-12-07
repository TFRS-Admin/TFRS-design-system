import { useMemo, useState } from 'react';

// Searchable icon grid. `names` is a list of icon names; `render(name)` returns the icon element.
export default function IconGrid({ names, render, limit = 240 }) {
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (s ? names.filter((n) => n.toLowerCase().includes(s)) : names).slice(0, limit);
  }, [q, names, limit]);
  return (
    <div style={{ padding: 16, fontFamily: 'system-ui, sans-serif' }}>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${names.length} icons`} style={{ width: '100%', maxWidth: 360, padding: '8px 12px', border: '1px solid #ddd', borderRadius: 8, marginBottom: 12 }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))', gap: 8 }}>
        {shown.map((n) => (
          <div key={n} title={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: 10, border: '1px solid #eee', borderRadius: 8, fontSize: 10, color: '#555', overflow: 'hidden' }}>
            {render(n)}
            <span style={{ maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{n}</span>
          </div>
        ))}
      </div>
      {names.length > shown.length && <p style={{ fontSize: 12, color: '#777' }}>Showing {shown.length} of {q ? 'the matching' : names.length} icons. Type in the search box to narrow.</p>}
    </div>
  );
}
