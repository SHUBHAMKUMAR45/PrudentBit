// src/app/components/Toolbar.tsx
"use client";

import React, { memo, useState, useRef, useEffect } from "react";
import { Search, X, ChevronDown, Filter, Download } from "lucide-react";
import type { SortField, SortOrder } from "@/app/types/patient";
import { MEDICAL_ISSUES } from "@/app/types/patient";

interface ToolbarProps {
  search: string;
  onSearch: (val: string) => void;
  medicalIssue: string;
  onMedicalIssue: (val: string) => void;
  minAge: string;
  onMinAge: (val: string) => void;
  maxAge: string;
  onMaxAge: (val: string) => void;
  sortField: SortField;
  sortOrder: SortOrder;
  onSortField: (val: SortField) => void;
  onSortOrder: (val: SortOrder) => void;
  total: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

/**
 * Toolbar matching the Figma design:
 * Row 1: Search (full width) + filter icon | Sort by: [field] [order]
 * Row 2: Active filter chips with × remove button
 * Row 3 (right): PDF download button
 */
const Toolbar = memo(function Toolbar({
  search, onSearch,
  medicalIssue, onMedicalIssue,
  minAge, onMinAge,
  maxAge, onMaxAge,
  sortField, sortOrder, onSortField, onSortOrder,
  hasActiveFilters, onClearFilters,
}: ToolbarProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // Close filter panel when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    }
    if (filterOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [filterOpen]);

  /** Build filter chips from active filters */
  const filterChips: { label: string; onRemove: () => void }[] = [];
  if (search) filterChips.push({ label: `Search: "${search}"`, onRemove: () => onSearch("") });
  if (medicalIssue) filterChips.push({
    label: medicalIssue.charAt(0).toUpperCase() + medicalIssue.slice(1),
    onRemove: () => onMedicalIssue(""),
  });
  if (minAge) filterChips.push({ label: `Min age: ${minAge}`, onRemove: () => onMinAge("") });
  if (maxAge) filterChips.push({ label: `Max age: ${maxAge}`, onRemove: () => onMaxAge("") });

  const SORT_FIELDS: { value: SortField; label: string }[] = [
    { value: "patient_name", label: "Name" },
    { value: "age", label: "Age" },
    { value: "medical_issue", label: "Condition" },
    { value: "patient_id", label: "ID" },
  ];

  return (
    <div className="pt-3 space-y-3">

      {/* Row 1: Search bar + Sort controls */}
      <div className="flex items-center gap-3">

        {/* Search input with filter icon */}
        <div className="relative flex-1" ref={filterRef}>
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search"
            className="w-full pl-9 pr-10 py-2 text-sm border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-400"
          />
          {/* Filter icon button */}
          <button
            onClick={() => setFilterOpen((o) => !o)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500 transition-colors"
            title="Toggle filters"
          >
            <Filter size={15} />
          </button>

          {/* Filter dropdown panel */}
          {filterOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-30 p-4 space-y-3">
              {/* Medical condition filter */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Medical Condition</label>
                <div className="relative">
                  <select
                    value={medicalIssue}
                    onChange={(e) => { onMedicalIssue(e.target.value); }}
                    className="w-full appearance-none pl-3 pr-7 py-2 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              </div>

              {/* Age range filter */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Age Range</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={minAge}
                    onChange={(e) => onMinAge(e.target.value)}
                    placeholder="Min"
                    min={0} max={120}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-400 text-xs">–</span>
                  <input
                    type="number"
                    value={maxAge}
                    onChange={(e) => onMaxAge(e.target.value)}
                    placeholder="Max"
                    min={0} max={120}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  onClick={() => { onClearFilters(); setFilterOpen(false); }}
                  className="text-xs text-gray-500 hover:text-gray-700 px-3 py-1.5 rounded border border-gray-200 hover:border-gray-300 transition"
                >
                  Clear all
                </button>
                <button
                  onClick={() => setFilterOpen(false)}
                  className="text-xs text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded transition"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sort controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-sm text-gray-500 font-medium whitespace-nowrap">Sort by:</span>

          {/* Sort field dropdown */}
          <div className="relative">
            <select
              value={sortField}
              onChange={(e) => onSortField(e.target.value as SortField)}
              className="appearance-none pl-3 pr-7 py-2 text-sm border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              {SORT_FIELDS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
            {/* Up/Down arrow icon matching Figma */}
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex flex-col leading-none" style={{ fontSize: 8, lineHeight: "6px" }}>
              <span>▲</span>
              <span>▼</span>
            </span>
          </div>

          {/* Sort order dropdown */}
          <div className="relative">
            <select
              value={sortOrder}
              onChange={(e) => onSortOrder(e.target.value as SortOrder)}
              className="appearance-none pl-3 pr-7 py-2 text-sm border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="asc">Asc</option>
              <option value="desc">Desc</option>
            </select>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex flex-col leading-none" style={{ fontSize: 8, lineHeight: "6px" }}>
              <span>▲</span>
              <span>▼</span>
            </span>
          </div>
        </div>
      </div>

      {/* Row 2: Active filter chips */}
      {filterChips.length > 0 && (
        <div className="flex items-center flex-wrap gap-2">
          {filterChips.map((chip, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-200"
            >
              {chip.label}
              <button
                onClick={chip.onRemove}
                className="text-gray-400 hover:text-gray-700 transition-colors flex-shrink-0"
              >
                <X size={12} />
              </button>
            </span>
          ))}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="text-xs text-blue-500 hover:text-blue-700 font-medium ml-1"
            >
              Clear all
            </button>
          )}
        </div>
      )}

      {/* Row 3: PDF button (right aligned) */}
      <div className="flex justify-end">
        <button
          className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 border border-gray-300 rounded px-3 py-1.5 hover:bg-gray-50 transition"
          title="Download PDF"
        >
          <span className="font-medium">PDF</span>
          <Download size={13} />
        </button>
      </div>
    </div>
  );
});

export default Toolbar;
