import React from 'react';
import * as S from './Stories';
const meta = S.default || {};
function Inner({ story }) {
  const args = { ...(meta.args || {}), ...(story.args || {}) };
  const render = story.render || meta.render; if (render) return render(args, { args });
  return meta.component ? React.createElement(meta.component, args) : null;
}
// Storybook decorators (wrappers) of the story and of the file
function Story({ story }) {
  const decos = [...(story.decorators || []), ...(meta.decorators || [])];
  const Wrapped = React.useMemo(() => decos.reduce((Cur, deco) => { const C = () => deco(Cur, { args: {} }); return C; }, () => <Inner story={story} />), []);
  return <Wrapped />;
}
export default function Preview() {
  return <div className="space-y-6">{Object.entries(S).filter(([k, v]) => k !== 'default' && v && typeof v === 'object').map(([k, v]) => <div key={k}><div className="mb-2 text-xs text-muted-foreground">{k}</div><Story story={v} /></div>)}</div>;
}
