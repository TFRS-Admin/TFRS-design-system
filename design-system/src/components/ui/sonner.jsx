import { Toaster as Sonner, toast } from 'sonner';

// Mount once at the app root. Use toast.success / toast.error / toast.info / toast.warning.
// Copy rule: past tense, specific, with a count ("Approved 14 price changes"). Errors say what to do next.
function Toaster(props) {
  const dark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  return (
    <Sonner
      theme={dark ? 'dark' : 'light'}
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast: 'group toast !rounded-md !border !border-border !bg-popover !text-popover-foreground !shadow-pop !font-sans',
          description: '!text-muted-foreground',
          actionButton: '!bg-primary !text-primary-foreground !rounded-sm',
          cancelButton: '!bg-muted !text-muted-foreground',
          success: '[&_[data-icon]]:!text-success-text',
          error: '[&_[data-icon]]:!text-destructive-text',
          warning: '[&_[data-icon]]:!text-warning-text',
          info: '[&_[data-icon]]:!text-info-text',
        },
      }}
      {...props}
    />
  );
}

export { Toaster, toast };
