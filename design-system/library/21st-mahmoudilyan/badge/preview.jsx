import { Badge } from './Component';
export default function Preview() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="normal">In stock</Badge><Badge variant="success">Approved</Badge><Badge variant="warning">Below MAP</Badge><Badge variant="info">Quoted</Badge><Badge variant="destructive">Backordered</Badge>
      <Badge size="sm" variant="success">Small</Badge>
    </div>
  );
}
