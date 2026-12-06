import { useState } from 'react';
import { TagsInput } from './Component';
export default function Preview() {
  const [tags, setTags] = useState(['light bar', 'console']);
  return <div className="w-96 max-w-full"><TagsInput tags={tags} setTags={setTags} /></div>;
}
