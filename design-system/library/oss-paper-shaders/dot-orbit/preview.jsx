import * as S from '@paper-design/shaders-react';
import { DotOrbitExample } from './Component';
const presets = S.dotOrbitPresets || [];
export default function Preview() { const p = presets[0] ? presets[0].params : {}; return <div style={{ position: 'relative', height: 380, overflow: 'hidden' }}><DotOrbitExample {...p} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} /></div>; }
