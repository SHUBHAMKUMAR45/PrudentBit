// src/app/components/Pagination.tsx
"use client";

import React, { memo, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

/**
 * Generates page numbers with ellipsis for large page counts.
 * Always shows: first page, last page, current ±1, and ellipsis as needed.
 */
function getPageNumbers(current: number, total: number): (number | "...")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "...")[] = [];
  const delta = 1; // pages around current

  const left = Math.max(2, current - delta);
  const right = Math.min(total - 1, current + delta);

  pages.push(1);
  if (left > 2) pages.push("...");
  for (let i = left; i <= right; i++) pages.push(i);
  if (right < total - 1) pages.push("...");
  pages.push(total);

  return pages;
}

/**
 * Pagination component matching the Figma design:
 * < Previous  [1]  [02]  [03]  [04]  [05]  [06]  [07]  Next >
 * Active page shown as filled blue circle.
 */
const Pagination = memo(function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const pageNumbers = useMemo(() => getPageNumbers(page, totalPages), [page, totalPages]);

  if (totalPages <= 1) return null;

  return (
    <nav className="flex items-center gap-1" aria-label="Pagination">
      {/* Previous button */}
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-md transition-colors ${
          page <= 1
            ? "text-gray-300 cursor-not-allowed"
            : "text-gray-600 hover:bg-gray-100"
        }`}
      >
        <ChevronLeft size={14} />
        Previous
      </button>

      {/* Page numbers */}
      {pageNumbers.map((p, idx) =>
        p === "..." ? (
          <span key={`ellipsis-${idx}`} className="px-2 py-1.5 text-sm text-gray-400 select-none">
            ...
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p as number)}
            className={`min-w-[32px] h-8 px-2 text-sm rounded-full font-medium transition-colors ${
              p === page
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {String(p).padStart(2, "0")}
          </button>
        )
      )}

      {/* Next button */}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-md transition-colors ${
          page >= totalPages
            ? "text-gray-300 cursor-not-allowed"
            : "text-gray-600 hover:bg-gray-100"
        }`}
      >
        Next
        <ChevronRight size={14} />
      </button>
    </nav>
  );
});

export default Pagination;
