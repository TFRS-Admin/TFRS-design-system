"use client";

import Pagination from './Component';
import { useState } from "react";

export default function PaginationDemo() {
  const [page, setPage] = useState(4);
  return <Pagination onPageChange={setPage} page={page} totalPages={12} />;
}
