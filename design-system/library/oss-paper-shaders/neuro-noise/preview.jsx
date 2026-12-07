import * as S from '@paper-design/shaders-react';
import { NeuroNoiseExample } from './Component';
const presets = S.neuroNoisePresets || [];
export default function Preview() { const p = presets[0] ? presets[0].params : {}; return <div style={{ position: 'relative', height: 380, overflow: 'hidden' }}><NeuroNoiseExample {...p} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} /></div>; }
