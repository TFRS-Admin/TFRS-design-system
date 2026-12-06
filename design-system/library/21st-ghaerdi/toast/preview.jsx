import { toast } from 'sonner';
import Toaster from './Component';
const b = 'rounded-md border border-border bg-card px-3 py-1.5 text-sm hover:bg-accent';
export default function Preview() {
  return (
    <div className="flex min-h-[200px] w-full items-center justify-center p-6">
      <div className="flex flex-wrap gap-2">
        <button className={b} onClick={() => toast('Quote sent', { description: 'Sent to the fleet manager.' })}>Default toast</button>
        <button className={b} onClick={() => toast('Price list imported', { description: '412 rows read.', action: { label: 'Undo', onClick: () => toast.info('Undone') } })}>With action</button>
      </div>
      <Toaster />
    </div>
  );
}
