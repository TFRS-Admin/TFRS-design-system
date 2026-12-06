import { MarqueeLogoScroller } from './Component';
const partners = [
  ['Procure', '2b/2b87e7cd0c48dbf324666f347340afc1156fc86a466021e480ac9c288c618fd6', '#668CFF', '#0049FF', '#003199'],
  ['Clerk', '86/86e19afda708cead229b714d25de147ef0b920cfea807c5b2933b30d17a234db', '#FFE766', '#FFCE00', '#B38F00'],
  ['Blender', '60/60a4c31343f8356ecbaaee324bd6253deacd8a6c27c3fe33f06ecc59ed4bd164', '#6690F0', '#255BE3', '#193B99'],
  ['Figma', '5b/5bcdea3417293412845b8298fe357fce3b192e8ff112d9b3fef315bc5cd127f6', '#C4C2FF', '#9896FF', '#5B4DCC'],
  ['Mocha', 'd3/d3f7f94d90089fd318a2649807d5d57cf353affcf9d4cd2c5d373062822cf507', '#FF66A1', '#FF007A', '#B3005A'],
  ['Layers', '59/59c903cc3c11f4fc63286675a5460bbaa5c80643acf85c3dd2394b27ab00eaf5', '#D9FF5A', '#AFFF01', '#7A9900'],
].map(([alt, path, from, via, to]) => ({ src: `https://cdn.21st.dev/assets/mirror/${path}.svg`, alt, gradient: { from, via, to } }));
export default function Preview() {
  return <div className="w-full"><MarqueeLogoScroller title="Trusted by agencies across Texas" description="Sample headline and text. Swap in your own logos." logos={partners} speed="normal" /></div>;
}
