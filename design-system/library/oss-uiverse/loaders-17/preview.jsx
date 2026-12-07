import { UiverseGrid } from '../../_shared/uiverse-grid.jsx';
const files = import.meta.glob('./snippets/*.html', { query: '?raw', import: 'default', eager: true });
export default function Preview() { return <UiverseGrid files={files} />; }
