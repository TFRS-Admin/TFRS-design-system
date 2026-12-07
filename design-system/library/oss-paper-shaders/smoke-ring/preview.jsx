import * as S from '@paper-design/shaders-react';
import { SmokeRingExample } from './Component';
const presets = S.smokeRingPresets || [];
export default function Preview() { const p = presets[0] ? presets[0].params : {}; return <div style={{ position: 'relative', height: 380, overflow: 'hidden' }}><SmokeRingExample {...p} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} /></div>; }
