// src/app/components/Pagination.tsx
"use client";

import React, { memo, useMemo } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

/**
 * Pagination bar with first/prev/page numbers/next/last navigation.
 * Includes a per-page selector. Page number list is memoized.
 */
const Pagination = memo(function Pagination({
  page, totalPages, total, limit, onPageChange, onLimitChange,
}: PaginationProps) {
  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  /** Memoized page number array with ellipsis for large ranges */
  const pageNumbers = useMemo((): (number | "…")[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);

    const pages: (number | "…")[] = [1];
    if (page > 3) pages.push("…");
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
      pages.push(i);
    }
    if (page < totalPages - 2) pages.push("…");
    pages.push(totalPages);
    return pages;
  }, [page, totalPages]);

  const btnBase = "inline-flex items-center justify-center rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
      {/* Left: showing info + per-page */}
      <div className="flex items-center gap-3 text-sm text-gray-500">
        <span>
          Showing{" "}
          <span className="font-semibold text-gray-700">{from}–{to}</span>
          {" "}of{" "}
          <span className="font-semibold text-gray-700">{total.toLocaleString()}</span>
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-gray-400">Per page:</span>
          <select
            value={limit}
            onChange={(e) => { onLimitChange(Number(e.target.value)); onPageChange(1); }}
            className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          >
            {[6, 12, 24, 48].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      </div>

      {/* Right: page buttons */}
      <div className="flex items-center gap-1">
        <button onClick={() => onPageChange(1)} disabled={page === 1}
          className={`${btnBase} p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 disabled:opacity-25 disabled:cursor-not-allowed`}>
          <ChevronsLeft size={15} />
        </button>
        <button onClick={() => onPageChange(page - 1)} disabled={page === 1}
          className={`${btnBase} p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 disabled:opacity-25 disabled:cursor-not-allowed`}>
          <ChevronLeft size={15} />
        </button>

        {pageNumbers.map((num, idx) =>
          num === "…" ? (
            <span key={`e-${idx}`} className="px-1 text-gray-300 text-sm select-none">…</span>
          ) : (
            <button
              key={num}
              onClick={() => onPageChange(num as number)}
              className={`${btnBase} min-w-[32px] h-8 px-2 text-sm font-medium ${
                page === num
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              {num}
            </button>
          )
        )}

        <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages}
          className={`${btnBase} p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 disabled:opacity-25 disabled:cursor-not-allowed`}>
          <ChevronRight size={15} />
        </button>
        <button onClick={() => onPageChange(totalPages)} disabled={page === totalPages}
          className={`${btnBase} p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 disabled:opacity-25 disabled:cursor-not-allowed`}>
          <ChevronsRight size={15} />
        </button>
      </div>
    </div>
  );
});

export default Pagination;
