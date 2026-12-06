import Input from './Component';
import { Search } from 'lucide-react';
export default function Preview() {
  return (
    <div className="flex w-72 flex-col gap-4">
      <Input placeholder="Normal" />
      <Input variant="destructive" placeholder="Error" />
      <Input variant="success" placeholder="Success" />
      <Input variant="warning" placeholder="Warning" />
      <Input size="lg" placeholder="Search parts" startAdornment={<Search className="size-4" />} />
    </div>
  );
}
