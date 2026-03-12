// src/app/components/PatientTable.tsx
"use client";

import React, { useState, memo } from "react";
import { ChevronUp, ChevronDown, ChevronsUpDown, Mail, Phone, MapPin } from "lucide-react";
import type { Patient, SortField, SortOrder } from "@/app/types/patient";
import { getIssueColors, getAvatarColor, getInitials } from "@/app/types/patient";

interface PatientTableProps {
  patients: Patient[];
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
}

/** Sort indicator icon shown in column headers */
function SortIcon({ field, active, order }: { field: SortField; active: SortField; order: SortOrder }) {
  if (field !== active) return <ChevronsUpDown size={13} className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />;
  return order === "asc"
    ? <ChevronUp size={13} className="text-blue-600" />
    : <ChevronDown size={13} className="text-blue-600" />;
}

/** Memoized row to prevent re-renders when other rows change */
const PatientRow = memo(function PatientRow({ patient }: { patient: Patient }) {
  const [imgError, setImgError] = useState(false);
  const contact = patient.contact[0];
  const colors = getIssueColors(patient.medical_issue);
  const avatarBg = getAvatarColor(patient.patient_id);
  const showImg = patient.photo_url && !imgError;

  return (
    <tr className="border-b border-gray-50 hover:bg-blue-50/30 transition-colors duration-100 group/row">
      {/* Patient */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          {showImg ? (
            <img
              src={patient.photo_url!}
              alt={patient.patient_name}
              onError={() => setImgError(true)}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0 ring-1 ring-gray-100"
            />
          ) : (
            <div className={`w-8 h-8 rounded-full ${avatarBg} flex items-center justify-center flex-shrink-0`}>
              <span className="text-white font-semibold text-[10px]">{getInitials(patient.patient_name)}</span>
            </div>
          )}
          <div>
            <p className="text-sm font-medium text-gray-900 whitespace-nowrap">{patient.patient_name}</p>
            <p className="text-[11px] text-gray-400">#{String(patient.patient_id).padStart(4, "0")}</p>
          </div>
        </div>
      </td>

      {/* Age */}
      <td className="px-4 py-3">
        <span className="inline-flex items-center justify-center w-9 h-7 rounded-lg bg-slate-50 border border-slate-100 text-slate-600 text-xs font-semibold">
          {patient.age}
        </span>
      </td>

      {/* Medical Issue */}
      <td className="px-4 py-3">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${colors.bg} ${colors.text}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${colors.dot} flex-shrink-0`} />
          {patient.medical_issue}
        </span>
      </td>

      {/* Phone */}
      <td className="px-4 py-3">
        {contact?.number ? (
          <a href={`tel:${contact.number}`} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-blue-600 transition-colors whitespace-nowrap">
            <Phone size={11} className="text-gray-300" />
            {contact.number}
          </a>
        ) : <span className="text-gray-300 text-xs">—</span>}
      </td>

      {/* Email */}
      <td className="px-4 py-3 max-w-[180px]">
        {contact?.email ? (
          <a href={`mailto:${contact.email}`} className="flex items-center gap-1.5 text-xs text-blue-500 hover:text-blue-700 transition-colors">
            <Mail size={11} className="text-blue-300 flex-shrink-0" />
            <span className="truncate">{contact.email}</span>
          </a>
        ) : <span className="text-gray-300 text-xs">—</span>}
      </td>

      {/* Address */}
      <td className="px-4 py-3 max-w-[200px]">
        {contact?.address ? (
          <div className="flex items-start gap-1.5">
            <MapPin size={11} className="text-gray-300 mt-0.5 flex-shrink-0" />
            <span className="text-xs text-gray-500 truncate">{contact.address}</span>
          </div>
        ) : <span className="text-gray-300 text-xs">—</span>}
      </td>
    </tr>
  );
});

/**
 * Patient table for the row/list view.
 * Column headers are sortable — clicking toggles sort direction.
 */
export default function PatientTable({ patients, sortField, sortOrder, onSort }: PatientTableProps) {
  const th = (label: string, field: SortField) => (
    <th
      key={field}
      onClick={() => onSort(field)}
      className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider cursor-pointer select-none group whitespace-nowrap"
    >
      <div className="flex items-center gap-1">
        {label}
        <SortIcon field={field} active={sortField} order={sortOrder} />
      </div>
    </th>
  );

  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-gray-50/80 border-b border-gray-100">
          <tr>
            {th("Patient", "patient_name")}
            {th("Age", "age")}
            {th("Condition", "medical_issue")}
            <th className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Phone</th>
            <th className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Email</th>
            <th className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Address</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-50">
          {patients.map((p) => (
            <PatientRow key={p.patient_id} patient={p} />
          ))}
        </tbody>
      </table>

      {patients.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-gray-300 text-4xl mb-3">🔍</p>
          <p className="text-sm font-medium text-gray-400">No patients found</p>
          <p className="text-xs text-gray-300 mt-1">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
