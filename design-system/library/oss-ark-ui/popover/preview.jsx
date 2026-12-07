import React from 'react';
const files = import.meta.glob('./examples/*.tsx', { eager: true });
export default function Preview() {
  return (
    <div className="space-y-8">
      {Object.entries(files).sort(([a], [b]) => a.localeCompare(b)).flatMap(([path, mod]) =>
        Object.entries(mod).filter(([k, v]) => typeof v === 'function' && /^[A-Z]/.test(k)).map(([k, C]) => (
          <div key={path + k}><div className="mb-2 text-xs text-muted-foreground">{path.replace('./examples/', '').replace('.tsx', '')}</div><C /></div>
        )))}
    </div>
  );
}
