import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./Component"
export default function Demo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger className="rounded border px-3 py-2 text-sm">Hover me</TooltipTrigger>
        <TooltipContent>A short helpful note</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
