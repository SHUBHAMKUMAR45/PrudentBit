// src/app/components/PatientTable.tsx
"use client";

import React, { memo } from "react";
import { ChevronRight, ArrowUp, ArrowDown, ChevronsUpDown } from "lucide-react";
import { motion } from "framer-motion";
import type { Patient, SortField, SortOrder } from "@/app/types/patient";
import { getIssueColors, getInitials, getAvatarColor } from "@/app/types/patient";

interface PatientTableProps {
  patients: Patient[];
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
}

/**
 * Medical Issue badge – colored pill matching the Figma design.
 */
function IssueBadge({ issue }: { issue: string }) {
  const colors = getIssueColors(issue);
  const label = issue.charAt(0).toUpperCase() + issue.slice(1);
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${colors.bg} ${colors.text} ${colors.border} border`}
    >
      {label}
    </span>
  );
}

/**
 * Patient avatar: shows photo if available,
 * robustly falls back to a unique pravatar.cc image based on patient_id.
 * This ensures 100% photo coverage as requested.
 */
function PatientAvatar({ patient }: { patient: Patient }) {
  const fallbackUrl = `https://i.pravatar.cc/150?u=patient-${patient.patient_id}`;
  const src = patient.photo_url || fallbackUrl;

  return (
    <div className="w-9 h-9 rounded-full ring-2 ring-white shadow-sm overflow-hidden flex-shrink-0 bg-gray-100 flex items-center justify-center">
      <img
        src={src}
        alt={patient.patient_name}
        className="w-full h-full object-cover"
        onError={(e) => {
          (e.target as HTMLImageElement).src = fallbackUrl;
        }}
      />
    </div>
  );
}

/**
 * Sortable column header
 */
function SortableHeader({
  label,
  field,
  currentField,
  currentOrder,
  onSort,
  className = "",
}: {
  label: string;
  field: SortField;
  currentField: SortField;
  currentOrder: SortOrder;
  onSort: (f: SortField) => void;
  className?: string;
}) {
  const isActive = currentField === field;
  return (
    <th
      className={`text-left text-blue-600 font-semibold text-xs py-3 px-4 cursor-pointer select-none hover:bg-blue-50 transition-colors ${className}`}
      onClick={() => onSort(field)}
    >
      <div className="flex items-center gap-1">
        <span>{label}</span>
        <span className="text-blue-400">
          {isActive ? (
            currentOrder === "asc" ? <ArrowUp size={12} /> : <ArrowDown size={12} />
          ) : (
            <ChevronsUpDown size={12} />
          )}
        </span>
      </div>
    </th>
  );
}

/**
 * Patient data table matching the Figma design:
 * Columns: ID | Name (+ avatar) | Age | Medical Issue | Address | Phone Number | Email ID | (chevron)
 */
const PatientTable = memo(function PatientTable({
  patients,
  sortField,
  sortOrder,
  onSort,
}: PatientTableProps) {
  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full min-w-[900px] border-collapse">
        <thead>
          <tr className="border-b border-gray-200 bg-white">
            <SortableHeader
              label="ID"
              field="patient_id"
              currentField={sortField}
              currentOrder={sortOrder}
              onSort={onSort}
              className="w-24"
            />
            <SortableHeader
              label="Name"
              field="patient_name"
              currentField={sortField}
              currentOrder={sortOrder}
              onSort={onSort}
              className="min-w-[160px]"
            />
            <SortableHeader
              label="Age"
              field="age"
              currentField={sortField}
              currentOrder={sortOrder}
              onSort={onSort}
              className="w-16"
            />
            <SortableHeader
              label="Medical Issue"
              field="medical_issue"
              currentField={sortField}
              currentOrder={sortOrder}
              onSort={onSort}
              className="min-w-[140px]"
            />
            {/* Non-sortable columns */}
            <th className="text-left text-blue-600 font-semibold text-xs py-3 px-4">Address</th>
            <th className="text-left text-blue-600 font-semibold text-xs py-3 px-4">Phone Number</th>
            <th className="text-left text-blue-600 font-semibold text-xs py-3 px-4">Email ID</th>
            <th className="w-10" />
          </tr>
        </thead>
        <tbody>
          {patients.length === 0 ? (
            <tr>
              <td colSpan={8} className="py-20 text-center text-gray-400 text-sm">
                <p className="text-4xl mb-3">🏥</p>
                <p>No patients found. Try adjusting your search or filters.</p>
              </td>
            </tr>
          ) : (
            patients.map((patient) => {
              const contact = patient.contact[0] ?? {};
              const address = contact.address ?? null;
              const phone = contact.number ?? null;
              const email = contact.email ?? null;

              // Format ID as ID-0001
              const formattedId = `ID-${String(patient.patient_id).padStart(4, "0")}`;

              return (
                <motion.tr
                  key={patient.patient_id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (patients.indexOf(patient) % 10) * 0.03 }}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer group"
                >
                  {/* ID */}
                  <td className="py-3.5 px-4 text-sm text-gray-600 font-mono">{formattedId}</td>

                  {/* Name + Avatar */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <PatientAvatar patient={patient} />
                      <span className="text-sm text-gray-900 font-medium">{patient.patient_name}</span>
                    </div>
                  </td>

                  {/* Age */}
                  <td className="py-3.5 px-4 text-sm text-gray-700">{patient.age}</td>

                  {/* Medical Issue */}
                  <td className="py-3.5 px-4">
                    <IssueBadge issue={patient.medical_issue} />
                  </td>

                  {/* Address */}
                  <td className="py-3.5 px-4 text-sm text-gray-700 max-w-[160px] truncate">
                    {address ?? <span className="text-red-500 font-medium">N/A</span>}
                  </td>

                  {/* Phone */}
                  <td className="py-3.5 px-4 text-sm">
                    {phone ? (
                      <span className="text-gray-700">{phone}</span>
                    ) : (
                      <span className="text-red-500 font-medium">N/A</span>
                    )}
                  </td>

                  {/* Email */}
                  <td className="py-3.5 px-4 text-sm">
                    {email ? (
                      <span className="text-gray-700 truncate max-w-[180px] block">{email}</span>
                    ) : (
                      <span className="text-red-500 font-medium">N/A</span>
                    )}
                  </td>

                  {/* Chevron */}
                  <td className="py-3.5 px-2 text-gray-400 group-hover:text-blue-500 transition-colors">
                    <ChevronRight size={16} />
                  </td>
                </motion.tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
});

export default PatientTable;
