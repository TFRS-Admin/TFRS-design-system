import IconGrid from '../../_shared/icon-grid.jsx';
const files = import.meta.glob('./icons/*.svg', { query: '?url', import: 'default', eager: true });
const map = Object.fromEntries(Object.entries(files).map(([k, v]) => [k.slice(8, -4), v]));
const names = Object.keys(map).sort();
export default function Preview() { return <IconGrid names={names} render={(n) => <img src={map[n]} alt={n} width={28} height={28} loading="lazy" />} />; }
