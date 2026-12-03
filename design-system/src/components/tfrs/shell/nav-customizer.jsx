import * as React from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { moveInCustomization, toggleHidden } from './nav-utils';

// Edit mode for the menu: show or hide, and reorder, per person. No drag and drop, so it works by keyboard and screen reader.
// value = { order, hidden } (see applyNavCustomization). The app stores it per user; admin defaults are the same shape.
function Rows({ items, parentKey, nav, value, onChange, depth = 0 }) {
  return (
    <ul className="grid gap-1">
      {items.map((it, i) => {
        const hidden = (value.hidden || []).includes(it.id);
        return (
          <li key={it.id}>
            <div className="flex items-center gap-2 rounded-md border bg-card px-2 py-1.5" style={{ marginLeft: depth * 20 }}>
              <span className="min-w-0 flex-1 truncate text-sm">{it.label}</span>
              <Button type="button" variant="ghost" size="icon-sm" aria-label={`Move ${it.label} up`} disabled={i === 0} onClick={() => onChange(moveInCustomization(nav, value, parentKey, it.id, -1))}><ArrowUp className="size-3.5" /></Button>
              <Button type="button" variant="ghost" size="icon-sm" aria-label={`Move ${it.label} down`} disabled={i === items.length - 1} onClick={() => onChange(moveInCustomization(nav, value, parentKey, it.id, 1))}><ArrowDown className="size-3.5" /></Button>
              <Switch aria-label={`Show ${it.label}`} checked={!hidden} onCheckedChange={() => onChange(toggleHidden(value, it.id))} />
            </div>
            {it.children?.length > 0 && <div className="mt-1"><Rows items={it.children} parentKey={it.id} nav={nav} value={value} onChange={onChange} depth={depth + 1} /></div>}
          </li>
        );
      })}
    </ul>
  );
}

export function NavCustomizer({ open, onOpenChange, nav, value = {}, onChange, onReset }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader><DialogTitle>Customize menu</DialogTitle><DialogDescription>Show or hide items and change their order. This only changes your own menu.</DialogDescription></DialogHeader>
        <div className="grid gap-4">
          {nav.map((g) => (
            <section key={g.id} aria-label={g.section || 'Menu'}>
              {g.section && <h3 className="type-eyebrow mb-1.5">{g.section}</h3>}
              <Rows items={g.items} parentKey={g.id} nav={nav} value={value} onChange={onChange} />
            </section>
          ))}
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={onReset}>Reset to default</Button>
          <Button type="button" onClick={() => onOpenChange(false)}>Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
