import './vars.scss';
import './framer.scss';
import { FramerCMDK } from './Component';
export default function Preview() { return <div className="cmdk-vars" style={{ padding: 24, minHeight: 420, display: 'flex', justifyContent: 'center', background: 'var(--gray1)' }}><FramerCMDK /></div>; }
