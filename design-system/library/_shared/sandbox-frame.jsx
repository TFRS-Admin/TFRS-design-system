import React from 'react';

// Shows a library part that needs React 19 and Tailwind 4 (built separately in design-system/sandbox/).
// The part runs inside an isolated frame that loads sandbox.js and sandbox.css from the "sandbox" folder next to the viewer.
export function SandboxFrame({ part }) {
  const ref = React.useRef(null);
  const wrap = React.useRef(null);
  const [visible, setVisible] = React.useState(false);
  const [height, setHeight] = React.useState(220);
  React.useEffect(() => {
    const el = wrap.current;
    if (!el || !('IntersectionObserver' in window)) { setVisible(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setVisible(true); io.disconnect(); } }, { rootMargin: '500px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  React.useEffect(() => {
    const on = (e) => { if (ref.current && e.source === ref.current.contentWindow && e.data && e.data.sandboxHeight) setHeight(Math.min(2400, Math.max(80, e.data.sandboxHeight))); };
    window.addEventListener('message', on);
    return () => window.removeEventListener('message', on);
  }, []);
  const doc = React.useMemo(() => {
    const u = (f) => new URL('./sandbox/' + f, document.baseURI).href;
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${u('sandbox.css')}"><style>html,body{background:transparent;margin:0}</style></head><body><div id="root"></div><script>window.__PART=${JSON.stringify(part)}</script><script type="module" src="${u('sandbox.js')}"></script></body></html>`;
  }, [part]);
  return (
    <div ref={wrap} style={{ minHeight: 120 }}>
      {visible && <iframe ref={ref} title={part} srcDoc={doc} style={{ width: '100%', height, border: 0, display: 'block' }} />}
    </div>
  );
}
