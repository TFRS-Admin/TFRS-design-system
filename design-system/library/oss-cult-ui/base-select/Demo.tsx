import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./Component"
export default function Demo() {
  return (
    <Select defaultValue="b">
      <SelectTrigger className="w-48"><SelectValue placeholder="Pick one" /></SelectTrigger>
      <SelectContent>
        <SelectItem value="a">Starter</SelectItem>
        <SelectItem value="b">Studio</SelectItem>
        <SelectItem value="c">Agency</SelectItem>
      </SelectContent>
    </Select>
  )
}
