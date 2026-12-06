import React from 'react';
import * as S from './Stories';
const meta = S.default || {};
function Story({ story }) {
  const args = { ...(meta.args || {}), ...(story.args || {}) };
  if (typeof story === 'function') return React.createElement(story, args);
  if (story.render) return story.render(args, { args });
  return meta.component ? React.createElement(meta.component, args) : null;
}
export default function Preview() {
  return <div className="space-y-6">{Object.entries(S).filter(([k, v]) => k !== 'default' && v && (typeof v === 'object' || typeof v === 'function')).map(([k, v]) => <div key={k}><div className="mb-2 text-xs text-muted-foreground">{v.storyName || k}</div><Story story={v} /></div>)}</div>;
}
