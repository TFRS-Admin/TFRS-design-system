import React from 'react';
import { createRoot } from 'react-dom/client';
import './sandbox.css';

// Shows one library part: every demo file saved in library/<kit>/<part>/demos/ is rendered one under the other.
// The viewer sets window.__PART to "<kit>/<part>" before loading this file.
const files = import.meta.glob('../../library/*/*/demos/*.{tsx,jsx}');
const part = window.__PART || location.hash.slice(1);
// Some demos expect a prop that the docs site's control panel supplies; these are the plain defaults.
const DEFAULT_PROPS = { 'oss-heroui/color-slider': { channel: 'hue' } };

class Guard extends React.Component {
  state = { err: null };
  static getDerivedStateFromError(err) { return { err }; }
  componentDidCatch(err) { console.log('PARTERR', part, String(err && err.stack || err).slice(0, 300)); }
  render() { return this.state.err ? <div style={{ color: '#b00', font: '12px sans-serif' }}>This example could not be shown: {String(this.state.err.message)}</div> : this.props.children; }
}

function Demo({ name, mod }) {
  const parts = Object.entries(mod).filter(([k, v]) => typeof v === 'function' && /^[A-Z]/.test(k));
  return parts.map(([k, C]) => (
    <section key={k} style={{ margin: '0 0 28px' }}>
      <div style={{ font: '11px/1.4 ui-sans-serif,system-ui,sans-serif', color: '#8a8a8a', margin: '0 0 8px' }}>{name}</div>
      <Guard><C {...(DEFAULT_PROPS[part] || {})} /></Guard>
    </section>
  ));
}

function App() {
  const [mods, setMods] = React.useState(null);
  React.useEffect(() => {
    const keys = Object.keys(files).filter((k) => k.includes('/' + part + '/demos/')).sort();
    Promise.all(keys.map(async (k) => [k.split('/').pop().replace(/\.(tsx|jsx)$/, ''), await files[k]()])).then(setMods, (e) => { console.log('PARTERR', part, String(e)); setMods([]); });
  }, []);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const send = () => parent.postMessage({ sandboxHeight: el.scrollHeight + 8, part }, '*');
    const ro = new ResizeObserver(send); ro.observe(el); send();
    return () => ro.disconnect();
  }, [mods]);
  return <div ref={ref} style={{ padding: 16 }}>{mods && mods.map(([n, m]) => <Demo key={n} name={n} mod={m} />)}</div>;
}
createRoot(document.getElementById('root')).render(<App />);
