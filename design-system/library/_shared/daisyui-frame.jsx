import React from 'react';
import css from './daisyui.css.txt?raw';

// daisyUI 5 examples are plain HTML class snippets for Tailwind 4. The stylesheet they need was generated ahead of time
// (daisyui.css.txt) and each snippet is shown in an isolated frame. The snippet itself is the repo's own docs example.
export function DaisyFrame({ html }) {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);
  const [height, setHeight] = React.useState(160);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setVisible(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setVisible(true); io.disconnect(); } }, { rootMargin: '600px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const doc = React.useMemo(() => `<!DOCTYPE html><html data-theme="light"><head><meta charset="utf-8"><style>${css}</style><style>body{padding:16px;margin:0}</style></head><body>${html}<script>document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a'))e.preventDefault()})</script></body></html>`, [html]);
  return (
    <div ref={ref} style={{ minHeight: 80 }}>
      {visible && (
        <iframe
          title="daisyUI example"
          srcDoc={doc}
          style={{ width: '100%', height, border: 0, display: 'block' }}
          onLoad={(e) => {
            const d = e.currentTarget.contentDocument;
            const fit = () => { if (d && d.body) setHeight(Math.min(1000, Math.max(80, d.body.scrollHeight + 32))); };
            fit(); setTimeout(fit, 400); setTimeout(fit, 1500);
          }}
        />
      )}
    </div>
  );
}
