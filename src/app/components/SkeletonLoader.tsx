// src/app/components/SkeletonLoader.tsx
"use client";

import React, { memo } from "react";
import type { ViewMode } from "@/app/types/patient";

interface SkeletonLoaderProps {
  count?: number;
  viewMode: ViewMode;
}

/** Single skeleton row for table view */
function SkeletonRow() {
  return (
    <tr className="border-b border-gray-100">
      <td className="py-3.5 px-4"><div className="h-3.5 w-16 bg-gray-200 rounded animate-pulse" /></td>
      <td className="py-3.5 px-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse flex-shrink-0" />
          <div className="h-3.5 w-32 bg-gray-200 rounded animate-pulse" />
        </div>
      </td>
      <td className="py-3.5 px-4"><div className="h-3.5 w-8 bg-gray-200 rounded animate-pulse" /></td>
      <td className="py-3.5 px-4"><div className="h-5 w-24 bg-gray-200 rounded animate-pulse" /></td>
      <td className="py-3.5 px-4"><div className="h-3.5 w-28 bg-gray-200 rounded animate-pulse" /></td>
      <td className="py-3.5 px-4"><div className="h-3.5 w-24 bg-gray-200 rounded animate-pulse" /></td>
      <td className="py-3.5 px-4"><div className="h-3.5 w-36 bg-gray-200 rounded animate-pulse" /></td>
      <td className="py-3.5 px-2"><div className="h-4 w-4 bg-gray-200 rounded animate-pulse" /></td>
    </tr>
  );
}

/** Single skeleton card for card view */
function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
      {/* Card header skeleton */}
      <div className="px-4 py-3 flex items-center justify-between bg-blue-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse flex-shrink-0" />
          <div className="space-y-1.5">
            <div className="h-3.5 w-28 bg-gray-300 rounded animate-pulse" />
            <div className="h-2.5 w-16 bg-gray-200 rounded animate-pulse" />
          </div>
        </div>
        <div className="h-6 w-14 bg-gray-300 rounded-full animate-pulse" />
      </div>
      {/* Card body skeleton */}
      <div className="px-4 py-3 space-y-3">
        <div className="h-5 w-20 bg-gray-200 rounded animate-pulse" />
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-200 rounded animate-pulse" />
          <div className="h-3 w-32 bg-gray-200 rounded animate-pulse" />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-200 rounded animate-pulse" />
          <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-200 rounded animate-pulse" />
          <div className="h-3 w-36 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}

const SkeletonLoader = memo(function SkeletonLoader({ count = 10, viewMode }: SkeletonLoaderProps) {
  if (viewMode === "row") {
    return (
      <div className="bg-white rounded-b border border-t-0 border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-3 px-4 text-left text-blue-600 font-semibold text-xs">ID</th>
              <th className="py-3 px-4 text-left text-blue-600 font-semibold text-xs">Name</th>
              <th className="py-3 px-4 text-left text-blue-600 font-semibold text-xs">Age</th>
              <th className="py-3 px-4 text-left text-blue-600 font-semibold text-xs">Medical Issue</th>
              <th className="py-3 px-4 text-left text-blue-600 font-semibold text-xs">Address</th>
              <th className="py-3 px-4 text-left text-blue-600 font-semibold text-xs">Phone Number</th>
              <th className="py-3 px-4 text-left text-blue-600 font-semibold text-xs">Email ID</th>
              <th className="w-10" />
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: count }).map((_, i) => <SkeletonRow key={i} />)}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  );
});

export default SkeletonLoader;
