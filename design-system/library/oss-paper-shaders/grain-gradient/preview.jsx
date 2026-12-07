import * as S from '@paper-design/shaders-react';
import { GrainGradientExample } from './Component';
const presets = S.grainGradientPresets || [];
export default function Preview() { const p = presets[0] ? presets[0].params : {}; return <div style={{ position: 'relative', height: 380, overflow: 'hidden' }}><GrainGradientExample {...p} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} /></div>; }
