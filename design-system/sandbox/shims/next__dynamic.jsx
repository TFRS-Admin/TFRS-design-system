import React from "react";
export default function Dynamic(loader) { const L = React.lazy(() => Promise.resolve(loader()).then((m) => (m && m.default ? m : { default: m }))); return (p) => <React.Suspense fallback={null}><L {...p} /></React.Suspense>; }
