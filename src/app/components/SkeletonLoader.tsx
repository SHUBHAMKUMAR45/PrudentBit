// src/app/components/SkeletonLoader.tsx
"use client";

import React, { memo } from "react";
import type { ViewMode } from "@/app/types/patient";

interface SkeletonLoaderProps {
  count?: number;
  viewMode: ViewMode;
}

const CardSkeleton = memo(function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
      <div className="h-1 bg-gray-100 w-full" />
      <div className="px-5 pt-4 pb-3 flex items-start gap-3">
        <div className="w-12 h-12 rounded-full bg-gray-100 flex-shrink-0" />
        <div className="flex-1 space-y-1.5 pt-0.5">
          <div className="h-3.5 bg-gray-100 rounded w-3/4" />
          <div className="h-3 bg-gray-100 rounded w-1/3" />
        </div>
        <div className="w-10 h-12 bg-gray-100 rounded-xl" />
      </div>
      <div className="px-5 pb-3">
        <div className="h-6 bg-gray-100 rounded-lg w-28" />
      </div>
      <div className="mx-5 border-t border-gray-50" />
      <div className="px-5 py-3 space-y-2">
        <div className="h-3 bg-gray-50 rounded w-full" />
        <div className="h-3 bg-gray-50 rounded w-3/4" />
        <div className="h-3 bg-gray-50 rounded w-2/3" />
      </div>
    </div>
  );
});

/**
 * Skeleton placeholder shown while patient data is loading.
 * Matches the visual structure of both card and row views.
 */
const SkeletonLoader = memo(function SkeletonLoader({ count = 12, viewMode }: SkeletonLoaderProps) {
  if (viewMode === "card") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: count }, (_, i) => <CardSkeleton key={i} />)}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-gray-50/80 border-b border-gray-100">
          <tr>
            {["Patient", "Age", "Condition", "Phone", "Email", "Address"].map((h) => (
              <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold text-gray-300 uppercase tracking-wider">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-50">
          {Array.from({ length: count }, (_, i) => (
            <tr key={i} className="animate-pulse">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100" />
                  <div className="space-y-1.5">
                    <div className="h-3 bg-gray-100 rounded w-28" />
                    <div className="h-2.5 bg-gray-100 rounded w-12" />
                  </div>
                </div>
              </td>
              {[40, 60, 52, 80, 64].map((w, j) => (
                <td key={j} className="px-4 py-3">
                  <div className="h-3 bg-gray-100 rounded" style={{ width: `${w}%` }} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

export default SkeletonLoader;
