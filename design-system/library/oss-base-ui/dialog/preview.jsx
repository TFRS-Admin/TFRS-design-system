import React from 'react';
const demos = import.meta.glob('./demos/*/*/index.tsx', { eager: true });
export default function Preview() {
  return (
    <div className="space-y-8">
      {Object.entries(demos).sort(([a], [b]) => a.localeCompare(b)).map(([path, mod]) => {
        const C = mod.default; const label = path.replace('./demos/', '').replace('/index.tsx', '');
        return <div key={path}><div className="mb-2 text-xs text-muted-foreground">{label}</div>{C ? <C /> : null}</div>;
      })}
    </div>
  );
}
