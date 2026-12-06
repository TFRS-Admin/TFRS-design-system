import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from './Component'

export default function Demo() {
  return (
    <ToastProvider>
      <Toast open>
        <div className="grid gap-1">
          <ToastTitle>Saved</ToastTitle>
          <ToastDescription>Your changes were saved.</ToastDescription>
        </div>
        <ToastClose />
      </Toast>
      <ToastViewport className="static flex max-w-sm p-4" />
    </ToastProvider>
  )
}
