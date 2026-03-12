// src/app/components/Toolbar.tsx
"use client";

import React, { memo } from "react";
import { Search, LayoutGrid, List, X, ChevronDown } from "lucide-react";
import type { SortField, SortOrder, ViewMode } from "@/app/types/patient";
import { MEDICAL_ISSUES } from "@/app/types/patient";

interface ToolbarProps {
  // Search
  search: string;
  onSearch: (val: string) => void;
  // Filters
  medicalIssue: string;
  onMedicalIssue: (val: string) => void;
  minAge: string;
  onMinAge: (val: string) => void;
  maxAge: string;
  onMaxAge: (val: string) => void;
  // Sort
  sortField: SortField;
  sortOrder: SortOrder;
  onSortField: (val: SortField) => void;
  onSortOrder: (val: SortOrder) => void;
  // View
  viewMode: ViewMode;
  onViewMode: (val: ViewMode) => void;
  // Stats
  total: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

/**
 * Toolbar component: search, two explicit filters (condition + age range),
 * sort controls, and card/table view toggle.
 * Memoized to avoid re-renders from parent state unrelated to toolbar props.
 */
const Toolbar = memo(function Toolbar({
  search, onSearch,
  medicalIssue, onMedicalIssue,
  minAge, onMinAge,
  maxAge, onMaxAge,
  sortField, sortOrder, onSortField, onSortOrder,
  viewMode, onViewMode,
  total, hasActiveFilters, onClearFilters,
}: ToolbarProps) {
  return (
    <div className="space-y-3">
      {/* Row 1: Search + View toggle */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search patients by name or email…"
            className="w-full pl-9 pr-9 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-300 transition"
          />
          {search && (
            <button onClick={() => onSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors">
              <X size={13} />
            </button>
          )}
        </div>

        {/* View mode toggle */}
        <div className="flex items-center bg-gray-100 rounded-xl p-1 gap-0.5 flex-shrink-0">
          <button
            onClick={() => onViewMode("card")}
            title="Card view"
            className={`p-2 rounded-lg transition-all ${viewMode === "card" ? "bg-white text-blue-600 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
          >
            <LayoutGrid size={15} />
          </button>
          <button
            onClick={() => onViewMode("row")}
            title="Table view"
            className={`p-2 rounded-lg transition-all ${viewMode === "row" ? "bg-white text-blue-600 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
          >
            <List size={15} />
          </button>
        </div>
      </div>

      {/* Row 2: Filters + Sort */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Filter 1: Medical Condition */}
        <div className="relative">
          <select
            value={medicalIssue}
            onChange={(e) => onMedicalIssue(e.target.value)}
            className={`appearance-none pl-3 pr-7 py-2 text-sm border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition cursor-pointer ${medicalIssue ? "border-blue-300 text-blue-700 bg-blue-50" : "border-gray-200 text-gray-600"}`}
          >
            <option value="">All Conditions</option>
            {MEDICAL_ISSUES.map((issue) => (
              <option key={issue} value={issue}>
                {issue.charAt(0).toUpperCase() + issue.slice(1)}
              </option>
            ))}
          </select>
          <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>

        {/* Filter 2: Age Range */}
        <div className="flex items-center gap-1.5 border border-gray-200 rounded-xl px-3 py-1.5 bg-white">
          <span className="text-xs text-gray-400 font-medium whitespace-nowrap">Age:</span>
          <input
            type="number"
            value={minAge}
            onChange={(e) => onMinAge(e.target.value)}
            placeholder="Min"
            min={0}
            max={120}
            className="w-14 text-sm text-gray-700 focus:outline-none placeholder:text-gray-300 bg-transparent"
          />
          <span className="text-gray-300 text-xs">–</span>
          <input
            type="number"
            value={maxAge}
            onChange={(e) => onMaxAge(e.target.value)}
            placeholder="Max"
            min={0}
            max={120}
            className="w-14 text-sm text-gray-700 focus:outline-none placeholder:text-gray-300 bg-transparent"
          />
        </div>

        {/* Sort field */}
        <div className="relative">
          <select
            value={sortField}
            onChange={(e) => onSortField(e.target.value as SortField)}
            className="appearance-none pl-3 pr-7 py-2 text-sm border border-gray-200 rounded-xl bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition cursor-pointer"
          >
            <option value="patient_id">Sort: ID</option>
            <option value="patient_name">Sort: Name</option>
            <option value="age">Sort: Age</option>
            <option value="medical_issue">Sort: Condition</option>
          </select>
          <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>

        {/* Sort order toggle */}
        <button
          onClick={() => onSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          className={`px-3 py-2 text-sm border rounded-xl transition-all font-medium whitespace-nowrap ${
            sortOrder === "desc"
              ? "bg-blue-50 border-blue-200 text-blue-600"
              : "bg-white border-gray-200 text-gray-500 hover:border-gray-300"
          }`}
        >
          {sortOrder === "asc" ? "↑ Asc" : "↓ Desc"}
        </button>

        {/* Active filter summary + clear */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-gray-400">{total.toLocaleString()} results</span>
            <button
              onClick={onClearFilters}
              className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 transition-colors font-medium"
            >
              <X size={11} />
              Clear
            </button>
          </div>
        )}
      </div>
    </div>
  );
});

export default Toolbar;
