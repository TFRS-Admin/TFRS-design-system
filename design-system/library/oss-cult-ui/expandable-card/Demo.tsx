import { ExpandableCard, ExpandableCardContent, ExpandableCardHeader, ExpandableContent, Expandable, ExpandableTrigger } from "./Component"
export default function Demo() {
  return (
    <Expandable>
      <ExpandableCard className="w-80" collapsedSize={{ width: 320, height: 90 }} expandedSize={{ width: 320, height: 220 }}>
        <ExpandableTrigger>
          <ExpandableCardHeader><div className="text-sm font-medium">Project brief</div></ExpandableCardHeader>
        </ExpandableTrigger>
        <ExpandableCardContent>
          <ExpandableContent preset="fade"><p className="text-sm text-muted-foreground">Tap to open the details of the brief.</p></ExpandableContent>
        </ExpandableCardContent>
      </ExpandableCard>
    </Expandable>
  )
}
