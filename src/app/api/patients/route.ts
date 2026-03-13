// src/app/api/patients/route.ts
import { NextRequest, NextResponse } from "next/server";
import { readFileSync } from "fs";
import path from "path";
import type { Patient, SortField, SortOrder } from "@/app/types/patient";

// Load data once at module level (cached in memory)
let cachedData: Patient[] | null = null;

function loadData(): Patient[] {
  if (cachedData) return cachedData;
  const filePath = path.join(process.cwd(), "src/app/api/patients/data.json");
  const raw = readFileSync(filePath, "utf-8");
  cachedData = JSON.parse(raw) as Patient[];
  return cachedData;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Parse query parameters
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "12")));
    const search = searchParams.get("search")?.trim().toLowerCase() || "";
    const medicalIssue = searchParams.get("medical_issue")?.trim().toLowerCase() || "";
    const sort = (searchParams.get("sort") || "patient_id") as SortField;
    const order = (searchParams.get("order") || "asc") as SortOrder;
    const minAge = searchParams.get("min_age") ? parseInt(searchParams.get("min_age")!) : null;
    const maxAge = searchParams.get("max_age") ? parseInt(searchParams.get("max_age")!) : null;

    let data = loadData();

    // --- Filter: search (name or email) ---
    if (search) {
      data = data.filter(
        (p) =>
          p.patient_name.toLowerCase().includes(search) ||
          p.contact[0]?.email?.toLowerCase().includes(search)
      );
    }

    // --- Filter: medical issue ---
    if (medicalIssue) {
      data = data.filter((p) => p.medical_issue.toLowerCase() === medicalIssue);
    }

    // --- Filter: age range ---
    if (minAge !== null) {
      data = data.filter((p) => p.age >= minAge);
    }
    if (maxAge !== null) {
      data = data.filter((p) => p.age <= maxAge);
    }

    // --- Sort ---
    const validSortFields: SortField[] = ["patient_name", "age", "medical_issue", "patient_id"];
    const safeSortField = validSortFields.includes(sort) ? sort : "patient_id";

    data = [...data].sort((a, b) => {
      const aVal = a[safeSortField];
      const bVal = b[safeSortField];

      if (typeof aVal === "string" && typeof bVal === "string") {
        return order === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      if (typeof aVal === "number" && typeof bVal === "number") {
        return order === "asc" ? aVal - bVal : bVal - aVal;
      }
      return 0;
    });

    // --- Pagination ---
    const total = data.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const paginated = data.slice(offset, offset + limit);

    // --- Statistics (for the entire loaded dataset, and specifically common ones) ---
    const allData = loadData();
    const stats = {
      total: allData.length,
      conditions: {
        fever: allData.filter(p => p.medical_issue === 'fever').length,
        headache: allData.filter(p => p.medical_issue === 'headache').length,
        'sore throat': allData.filter(p => p.medical_issue === 'sore throat').length,
        sinusitis: allData.filter(p => p.medical_issue === 'sinusitis').length,
        'allergic reaction': allData.filter(p => p.medical_issue === 'allergic reaction').length,
      }
    };

    return NextResponse.json({
      data: paginated,
      total,
      page,
      limit,
      totalPages,
      stats,
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch patients data" },
      { status: 500 }
    );
  }
}
