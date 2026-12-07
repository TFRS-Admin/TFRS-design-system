import React from 'react';

// Uiverse examples are small self-contained HTML and CSS snippets. Each one is shown in its own isolated frame (so their styles cannot touch each other),
// loaded only when it scrolls near the screen.
function Snippet({ name, html }) {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);
  const [h, setH] = React.useState(150);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setVisible(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setVisible(true); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const doc = React.useMemo(() => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;min-height:100%}body{display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;min-height:150px;font-family:system-ui,sans-serif}</style></head><body>${html}</body></html>`, [html]);
  return (
    <div ref={ref}>
      <div className="mb-1 truncate text-[11px] text-muted-foreground" title={name}>{name}</div>
      <div className="overflow-hidden rounded-md border" style={{ height: h }}>
        {visible && <iframe title={name} srcDoc={doc} sandbox="allow-scripts" style={{ width: '100%', height: '100%', border: 0 }} onLoad={() => setH(200)} />}
      </div>
    </div>
  );
}

export function UiverseGrid({ files }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(files).sort(([a], [b]) => a.localeCompare(b)).map(([path, html]) => (
        <Snippet key={path} name={path.split('/').pop().replace('.html', '')} html={html} />
      ))}
    </div>
  );
}
