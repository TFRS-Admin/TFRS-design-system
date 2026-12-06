import React from 'react';
import css from './hyperui-component.css.txt?raw';

// HyperUI examples are full HTML pages built for their own Tailwind 4 stylesheet (component.css). They are shown in an
// isolated frame so that stylesheet cannot touch the rest of the viewer. The page itself is the repo's own file, untouched.
export function HtmlFrame({ html }) {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);
  const [height, setHeight] = React.useState(360);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setVisible(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setVisible(true); io.disconnect(); } }, { rootMargin: '600px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const doc = React.useMemo(() => {
    return html
      .replace(/<link href="\/component\.css" rel="stylesheet" \/>/g, () => `<style>${css}</style>`)
      .replace(/<script src="\/component\.js"[^>]*><\/script>/g, `<script>document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a'))e.preventDefault()})</script>`);
  }, [html]);
  return (
    <div ref={ref} style={{ minHeight: 120 }}>
      {visible && (
        <iframe
          title="HyperUI example"
          srcDoc={doc}
          style={{ width: '100%', height, border: 0, display: 'block' }}
          onLoad={(e) => {
            const d = e.currentTarget.contentDocument;
            const fit = () => { if (d && d.body) setHeight(Math.min(1400, Math.max(120, d.documentElement.scrollHeight))); };
            fit(); setTimeout(fit, 400); setTimeout(fit, 1500);
          }}
        />
      )}
    </div>
  );
}
