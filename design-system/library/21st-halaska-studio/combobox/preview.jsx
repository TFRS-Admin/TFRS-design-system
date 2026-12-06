import { useState } from 'react';
import Combobox from './Component.jsx';
export default function Preview() {
  const [v, setV] = useState('whelen');
  return (
    <div style={{ width: 260, height: 300 }}>
      <Combobox label="Vendor" value={v} onChange={setV} options={[{ value: 'whelen', label: 'Whelen' }, { value: 'setina', label: 'Setina' }, { value: 'havis', label: 'Havis' }, { value: 'code3', label: 'Code 3' }]} />
    </div>
  );
}
