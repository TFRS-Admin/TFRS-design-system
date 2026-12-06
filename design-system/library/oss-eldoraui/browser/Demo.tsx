import { Browser } from './Component'

export function BrowserDemo() {
  return (
    <div className="h-full">
      <Browser initialUrl="https://www.eldoraui.site" loadingDuration={1500} />
    </div>
  )
}
