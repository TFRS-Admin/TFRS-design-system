import html from './Component.html?raw';
import { HtmlFrame } from '../../_shared/hyperui-frame.jsx';
export default function Preview() { return <HtmlFrame html={html} />; }
