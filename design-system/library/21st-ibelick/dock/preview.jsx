import { Home, Package, Component, Activity, Mail } from 'lucide-react';
import { Dock, DockIcon, DockItem, DockLabel } from './Component';
const data = [['Home', Home], ['Products', Package], ['Parts', Component], ['Activity', Activity], ['Email', Mail]];
export default function Preview() {
  return (
    <div className="flex h-44 w-full items-end justify-center pb-2">
      <Dock className="items-end pb-3">
        {data.map(([t, I]) => (
          <DockItem key={t} className="aspect-square rounded-full bg-gray-200"><DockLabel>{t}</DockLabel><DockIcon><I className="h-full w-full text-neutral-600" /></DockIcon></DockItem>
        ))}
      </Dock>
    </div>
  );
}
