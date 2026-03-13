// src/app/lib/usePatients.ts
"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type {
  Patient,
  PatientsApiResponse,
  PatientStats,
  SortField,
  SortOrder,
} from "@/app/types/patient";

interface UsePatientsOptions {
  initialLimit?: number;
}

export interface UsePatientsReturn {
  patients: Patient[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
  loading: boolean;
  error: string | null;
  // Search
  search: string;
  setSearch: (val: string) => void;
  // Filters
  medicalIssue: string;
  setMedicalIssue: (val: string) => void;
  minAge: string;
  setMinAge: (val: string) => void;
  maxAge: string;
  setMaxAge: (val: string) => void;
  // Sort
  sortField: SortField;
  sortOrder: SortOrder;
  setSortField: (val: SortField) => void;
  setSortOrder: (val: SortOrder) => void;
  toggleSort: (field: SortField) => void;
  // Pagination
  setPage: (val: number) => void;
  setLimit: (val: number) => void;
  // Utilities
  clearFilters: () => void;
  hasActiveFilters: boolean;
  stats: PatientStats | null;
}

/**
 * Custom hook for fetching and managing patient data from /api/patients.
 * Features:
 * - Debounced search (300ms) with AbortController for stale request cancellation
 * - Filter by medical_issue, min_age, max_age
 * - Sort by any SortField, ascending or descending
 * - Server-side pagination with configurable limit
 */
export function usePatients({ initialLimit = 12 }: UsePatientsOptions = {}): UsePatientsReturn {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(initialLimit);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<PatientStats | null>(null);

  // Raw search input (shown in the input field)
  const [search, setSearchRaw] = useState("");
  // Debounced search (sent to API)
  const [debouncedSearch, setDebouncedSearch] = useState("");
  // Filters
  const [medicalIssue, setMedicalIssueRaw] = useState("");
  const [minAge, setMinAgeRaw] = useState("");
  const [maxAge, setMaxAgeRaw] = useState("");
  // Sort
  const [sortField, setSortFieldRaw] = useState<SortField>("patient_id");
  const [sortOrder, setSortOrderRaw] = useState<SortOrder>("asc");

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /** Debounce search: update raw immediately, delay API param by 300ms */
  const setSearch = useCallback((val: string) => {
    setSearchRaw(val);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setDebouncedSearch(val);
      setPage(1);
    }, 300);
  }, []);

  const setMedicalIssue = useCallback((val: string) => {
    setMedicalIssueRaw(val);
    setPage(1);
  }, []);

  const setMinAge = useCallback((val: string) => {
    setMinAgeRaw(val);
    setPage(1);
  }, []);

  const setMaxAge = useCallback((val: string) => {
    setMaxAgeRaw(val);
    setPage(1);
  }, []);

  const setSortField = useCallback((val: SortField) => {
    setSortFieldRaw(val);
    setPage(1);
  }, []);

  const setSortOrder = useCallback((val: SortOrder) => {
    setSortOrderRaw(val);
    setPage(1);
  }, []);

  /**
   * Toggle sort: clicking the same field flips order;
   * clicking a different field resets to ascending.
   */
  const toggleSort = useCallback(
    (field: SortField) => {
      if (field === sortField) {
        setSortOrderRaw((prev) => (prev === "asc" ? "desc" : "asc"));
      } else {
        setSortFieldRaw(field);
        setSortOrderRaw("asc");
      }
      setPage(1);
    },
    [sortField]
  );

  const clearFilters = useCallback(() => {
    setSearch("");
    setDebouncedSearch("");
    setMedicalIssueRaw("");
    setMinAgeRaw("");
    setMaxAgeRaw("");
    setPage(1);
  }, [setSearch]);

  const hasActiveFilters = Boolean(search || medicalIssue || minAge || maxAge);

  // Fetch data whenever any relevant query param changes
  useEffect(() => {
    const controller = new AbortController();

    async function fetchPatients() {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
          sort: sortField,
          order: sortOrder,
        });
        if (debouncedSearch) params.set("search", debouncedSearch);
        if (medicalIssue)    params.set("medical_issue", medicalIssue);
        if (minAge)          params.set("min_age", minAge);
        if (maxAge)          params.set("max_age", maxAge);

        const res = await fetch(`/api/patients?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body?.error ?? `HTTP ${res.status}: Failed to fetch patients`);
        }

        const json: PatientsApiResponse = await res.json();
        setPatients(json.data);
        setTotal(json.total);
        setTotalPages(json.totalPages);
        if (json.stats) setStats(json.stats);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError((err as Error).message || "An unexpected error occurred");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchPatients();

    // Cleanup: cancel in-flight request when deps change or component unmounts
    return () => controller.abort();
  }, [page, limit, debouncedSearch, medicalIssue, minAge, maxAge, sortField, sortOrder]);

  return {
    patients,
    total,
    page,
    totalPages,
    limit,
    loading,
    error,
    search,
    setSearch,
    medicalIssue,
    setMedicalIssue,
    minAge,
    setMinAge,
    maxAge,
    setMaxAge,
    sortField,
    sortOrder,
    setSortField,
    setSortOrder,
    toggleSort,
    setPage,
    setLimit,
    clearFilters,
    hasActiveFilters,
    stats,
  };
}
