import React from 'react';
import css from './meraki.css.txt?raw';

// Meraki UI examples are full HTML pages that load Tailwind from its web script. Here the Tailwind styles they need were
// generated ahead of time (meraki.css.txt) and the page is shown in an isolated frame. The page itself is the repo's own file.
export function FragmentFrame({ html }) {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);
  const [height, setHeight] = React.useState(300);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setVisible(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setVisible(true); io.disconnect(); } }, { rootMargin: '600px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const doc = React.useMemo(() => html
    .replace(/<script src="https:\/\/cdn\.tailwindcss\.com"[^>]*><\/script>/g, () => `<style>${css}</style>`)
    .replace(/<\/body>/i, `<script>document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a'))e.preventDefault()})</script></body>`), [html]);
  return (
    <div ref={ref} style={{ minHeight: 120 }}>
      {visible && (
        <iframe
          title="Meraki UI example"
          srcDoc={doc}
          style={{ width: '100%', height, border: 0, display: 'block' }}
          onLoad={(e) => {
            const d = e.currentTarget.contentDocument;
            const fit = () => { if (d && d.documentElement) setHeight(Math.min(1400, Math.max(120, d.documentElement.scrollHeight))); };
            fit(); setTimeout(fit, 400); setTimeout(fit, 1500);
          }}
        />
      )}
    </div>
  );
}
