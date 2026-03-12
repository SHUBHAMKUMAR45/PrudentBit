// src/app/components/Dashboard.tsx
"use client";

import React, { useState, useMemo } from "react";
import { Activity, AlertCircle, RefreshCw } from "lucide-react";
import { usePatients } from "@/app/lib/usePatients";
import Toolbar from "./Toolbar";
import PatientCard from "./PatientCard";
import PatientTable from "./PatientTable";
import Pagination from "./Pagination";
import SkeletonLoader from "./SkeletonLoader";
import StatsBar from "./StatsBar";
import type { ViewMode } from "@/app/types/patient";

/**
 * Main dashboard page component.
 * Orchestrates all sub-components and owns the view mode state.
 * Data fetching and query state is encapsulated in usePatients hook.
 */
export default function Dashboard() {
  const [viewMode, setViewMode] = useState<ViewMode>("card");

  const {
    patients, total, page, totalPages, limit,
    loading, error,
    search, setSearch,
    medicalIssue, setMedicalIssue,
    minAge, setMinAge,
    maxAge, setMaxAge,
    sortField, sortOrder, setSortField, setSortOrder, toggleSort,
    setPage, setLimit,
    clearFilters, hasActiveFilters,
  } = usePatients({ initialLimit: 12 });

  /** Memoized grid to avoid re-creating the list on unrelated state changes */
  const cardGrid = useMemo(() => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {patients.map((patient) => (
        <PatientCard key={patient.patient_id} patient={patient} />
      ))}
      {patients.length === 0 && (
        <div className="col-span-full py-20 text-center">
          <p className="text-5xl mb-4">🏥</p>
          <p className="text-base font-semibold text-gray-400">No patients found</p>
          <p className="text-sm text-gray-300 mt-1">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  ), [patients]);

  return (
    <div className="min-h-screen bg-[#f8fafc]">

      {/* ── Header ── */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-20 shadow-sm">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-sm">
              <Activity size={17} className="text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 leading-tight">Patient Dashboard</h1>
              <p className="text-[11px] text-gray-400">Healthcare Management System</p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500 bg-gray-50 rounded-xl px-3 py-1.5 border border-gray-100">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
            Live · 1,000 records
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* Stats */}
        <StatsBar filteredTotal={total} />

        {/* Toolbar */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4 mb-5">
          <Toolbar
            search={search} onSearch={setSearch}
            medicalIssue={medicalIssue} onMedicalIssue={setMedicalIssue}
            minAge={minAge} onMinAge={setMinAge}
            maxAge={maxAge} onMaxAge={setMaxAge}
            sortField={sortField} sortOrder={sortOrder}
            onSortField={setSortField} onSortOrder={setSortOrder}
            viewMode={viewMode} onViewMode={setViewMode}
            total={total} hasActiveFilters={hasActiveFilters} onClearFilters={clearFilters}
          />
        </div>

        {/* Error state */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-5 flex items-start gap-3">
            <AlertCircle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-red-700">Failed to load data</p>
              <p className="text-xs text-red-500 mt-0.5">{error}</p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 font-medium transition-colors"
            >
              <RefreshCw size={12} />
              Retry
            </button>
          </div>
        )}

        {/* Content */}
        {loading ? (
          <SkeletonLoader count={limit} viewMode={viewMode} />
        ) : viewMode === "card" ? (
          cardGrid
        ) : (
          <PatientTable
            patients={patients}
            sortField={sortField}
            sortOrder={sortOrder}
            onSort={toggleSort}
          />
        )}

        {/* Pagination */}
        {!loading && !error && total > 0 && (
          <div className="mt-5 bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-3.5">
            <Pagination
              page={page} totalPages={totalPages} total={total} limit={limit}
              onPageChange={setPage} onLimitChange={setLimit}
            />
          </div>
        )}
      </main>
    </div>
  );
}
