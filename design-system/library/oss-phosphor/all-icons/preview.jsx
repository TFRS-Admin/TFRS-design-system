import * as P from '@phosphor-icons/react';
import IconGrid from '../../_shared/icon-grid.jsx';
const names = Object.keys(P).filter((k) => /^[A-Z]/.test(k) && !k.endsWith('Icon') && typeof P[k] === 'object' || typeof P[k] === 'function').filter((k) => /^[A-Z]/.test(k) && !k.endsWith('Icon') && k !== 'IconContext' && k !== 'IconBase' && k !== 'SSR').sort();
export default function Preview() { return <IconGrid names={names} render={(n) => { const C = P[n]; return <C size={28} weight="regular" />; }} />; }
