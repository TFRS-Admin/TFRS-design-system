import { Link } from './Component';
import { Link1AngularRight } from "@tailgrids/icons";

export default function LinkPreview() {
  return (
    <Link href="#" variant="primary">
      External Link
      <Link1AngularRight />
    </Link>
  );
}
