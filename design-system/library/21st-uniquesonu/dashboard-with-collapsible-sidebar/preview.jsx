import { Example } from './Component';
export default function Preview() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200" style={{ height: 620, transform: 'translateZ(0)' }}>
      <div className="h-full overflow-auto" style={{ ['--vh']: '620px' }}>
        <Example />
      </div>
    </div>
  );
}
