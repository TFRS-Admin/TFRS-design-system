import React from 'react';
import { render } from 'react-email';

// React Email templates are full HTML emails. Each one is turned into its HTML (the same way it would be sent) and shown in an isolated frame.
export function EmailFrame({ Email }) {
  const [html, setHtml] = React.useState('');
  const [height, setHeight] = React.useState(500);
  const [err, setErr] = React.useState(null);
  React.useEffect(() => {
    let live = true;
    Promise.resolve(render(React.createElement(Email, Email.PreviewProps || {}))).then((h) => { if (live) setHtml(h); }, (e) => { if (live) setErr(String(e && e.message || e)); });
    return () => { live = false; };
  }, [Email]);
  if (err) throw new Error(err);
  if (!html) return <div style={{ minHeight: 160 }} />;
  return (
    <iframe
      title="email"
      srcDoc={html.replace(/<\/body>/i, `<script>document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a'))e.preventDefault()})</script></body>`)}
      style={{ width: '100%', height, border: 0, display: 'block', background: '#fff' }}
      onLoad={(e) => { const d = e.currentTarget.contentDocument; const fit = () => { if (d && d.documentElement) setHeight(Math.min(1800, Math.max(200, d.documentElement.scrollHeight))); }; fit(); setTimeout(fit, 500); }}
    />
  );
}
