import { Button } from "@/components/ui/button"
import { ButtonGroup } from './Component'

export default function ButtonGroupDemo() {
  return (
    <ButtonGroup>
      <Button intent="secondary">Down</Button>
      <Button intent="secondary">Up</Button>
    </ButtonGroup>
  )
}
