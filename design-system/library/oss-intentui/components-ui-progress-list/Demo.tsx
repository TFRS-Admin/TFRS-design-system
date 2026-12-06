import { ProgressList, ProgressListItem } from './Component'

const steps = [
  { id: "details", label: "Details" },
  { id: "customize", label: "Customize" },
  { id: "payment", label: "Payment" },
  { id: "complete", label: "Complete" },
]

export default function ProgressListCollectionExample() {
  return (
    <ProgressList aria-label="Checkout" items={steps} selectedKey="payment">
      {(step) => <ProgressListItem>{step.label}</ProgressListItem>}
    </ProgressList>
  )
}
