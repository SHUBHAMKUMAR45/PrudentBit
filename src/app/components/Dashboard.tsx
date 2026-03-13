// src/app/components/Dashboard.tsx
"use client";

import React, { useState, useMemo, useCallback } from "react";
import { AlertCircle, RefreshCw, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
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
 * Matches the Figma design with:
 * - Blue gradient header with cross pattern
 * - Table/Card view tabs with active filter count
 * - Toolbar with search, filter chips, sort
 * - Patient table or card grid
 * - Pagination
 */
export default function Dashboard() {
  const [viewMode, setViewMode] = useState<ViewMode>("row");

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
    stats,
  } = usePatients({ initialLimit: 10 });

  // Count active filters for the badge
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (search) count++;
    if (medicalIssue) count++;
    if (minAge) count++;
    if (maxAge) count++;
    return count;
  }, [search, medicalIssue, minAge, maxAge]);

  const handleViewMode = useCallback((mode: ViewMode) => {
    setViewMode(mode);
    // Adjust limit based on view mode: 10 for table, 12 for cards (4x3 grid)
    setLimit(mode === "row" ? 10 : 12);
  }, [setLimit]);

  /** Memoized card grid to avoid re-renders */
  const cardGrid = useMemo(() => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {patients.map((patient) => (
        <PatientCard key={patient.patient_id} patient={patient} />
      ))}
      {patients.length === 0 && (
        <div className="col-span-full py-20 text-center">
          <p className="text-5xl mb-4">🏥</p>
          <p className="text-base font-semibold text-gray-500">No patients found</p>
          <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  ), [patients]);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Blue gradient header (matches Figma) ── */}
      <header
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 60%, #60a5fa 100%)",
          minHeight: "120px",
        }}
      >
        {/* Decorative cross pattern overlay on the right */}
        <div
          className="absolute inset-y-0 right-0 w-3/5 pointer-events-none"
          style={{
            background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70' viewBox='0 0 70 70'%3E%3Crect x='27' y='8' width='16' height='54' rx='5' fill='white' fill-opacity='0.18'/%3E%3Crect x='8' y='27' width='54' height='16' rx='5' fill='white' fill-opacity='0.18'/%3E%3C/svg%3E") repeat`,
            backgroundSize: "70px 70px",
          }}
        />
        <div className="relative z-10 px-8 py-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Patient Directory</h1>
            <p className="text-blue-100 mt-1 text-sm font-medium">{total.toLocaleString()} Patients Found</p>
          </motion.div>
        </div>
      </header>

      {/* ── Content area ── */}
      <main className="px-8 -mt-6 relative z-20">

        {/* Stats Section */}
        <StatsBar stats={stats} />

        {/* ── View Mode Tabs + Active Filters badge ── */}
        <div className="bg-white rounded-t-xl border border-gray-200 flex items-center justify-between px-6 pt-1">
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleViewMode("row")}
              className={`px-6 py-4 text-sm font-bold border-b-2 transition-all duration-300 ${
                viewMode === "row"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              Table View
            </button>
            <button
              onClick={() => handleViewMode("card")}
              className={`px-6 py-4 text-sm font-bold border-b-2 transition-all duration-300 ${
                viewMode === "card"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              Card View
            </button>
          </div>
          {/* Active Filters count */}
          {activeFilterCount > 0 && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-bold ring-1 ring-blue-100"
            >
              <Activity size={14} />
              <span>{activeFilterCount} Active Filters</span>
            </motion.div>
          )}
        </div>

        {/* ── Toolbar ── */}
        <div className="bg-white border-x border-gray-200 px-6 py-4">
          <Toolbar
            search={search} onSearch={setSearch}
            medicalIssue={medicalIssue} onMedicalIssue={setMedicalIssue}
            minAge={minAge} onMinAge={setMinAge}
            maxAge={maxAge} onMaxAge={setMaxAge}
            sortField={sortField} sortOrder={sortOrder}
            onSortField={setSortField} onSortOrder={setSortOrder}
            total={total} hasActiveFilters={hasActiveFilters} onClearFilters={clearFilters}
          />
        </div>

        {/* ── Error state ── */}
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-red-50 border-x border-red-200 px-6 py-4 flex items-start gap-3"
          >
            <AlertCircle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-red-700">Failed to load data</p>
              <p className="text-xs text-red-500 mt-0.5">{error}</p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 font-bold transition-colors"
            >
              <RefreshCw size={12} />
              Retry
            </button>
          </motion.div>
        )}

        {/* ── Patient Content ── */}
        <div className="bg-white rounded-b-xl border border-gray-200 overflow-hidden min-h-[400px]">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-6"
              >
                <SkeletonLoader count={limit} viewMode={viewMode} />
              </motion.div>
            ) : (
              <motion.div
                key={viewMode}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="p-0"
              >
                {viewMode === "card" ? (
                  <div className="p-6">{cardGrid}</div>
                ) : (
                  <PatientTable
                    patients={patients}
                    sortField={sortField}
                    sortOrder={sortOrder}
                    onSort={toggleSort}
                  />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Pagination ── */}
        {!loading && !error && total > 0 && (
          <div className="mt-6 flex justify-center">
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
