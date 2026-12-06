import { RiDeleteBinLine } from '@remixicon/react';
import { AlertDialog, ModalTrigger } from './Component';
export default function Preview() {
  return (
    <div className="flex h-24 w-full items-center justify-center">
      <ModalTrigger>
        <button type="button" className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-destructive px-3 text-sm font-medium text-destructive-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          <RiDeleteBinLine className="size-[18px]" aria-hidden /> Delete project
        </button>
        <AlertDialog title="Delete project?" description="Acme Dashboard and its 24 files will be deleted for everyone. You can't undo this." confirmLabel="Delete project" pendingLabel="Deleting..." onConfirm={() => new Promise((r) => setTimeout(r, 1200))} />
      </ModalTrigger>
    </div>
  );
}
