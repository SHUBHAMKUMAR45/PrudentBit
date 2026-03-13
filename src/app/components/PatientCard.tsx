// src/app/components/PatientCard.tsx
"use client";

import React, { memo } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";
import type { Patient } from "@/app/types/patient";
import { getIssueColors, getInitials, getAvatarColor } from "@/app/types/patient";

interface PatientCardProps {
  patient: Patient;
}

/**
 * Patient avatar: shows photo if available, 
 * robustly falls back to a unique pravatar.cc image based on patient_id.
 * This ensures 100% photo coverage as requested.
 */
function PatientAvatar({ patient, size = "md" }: { patient: Patient; size?: "sm" | "md" }) {
  const dims = size === "sm" ? "w-10 h-10" : "w-12 h-12";
  const fallbackUrl = `https://i.pravatar.cc/150?u=patient-${patient.patient_id}`;
  const src = patient.photo_url || fallbackUrl;

  return (
    <div className={`${dims} rounded-full overflow-hidden flex-shrink-0 bg-gray-100 ring-2 ring-white shadow-sm flex items-center justify-center`}>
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
 * Patient card matching the Figma card view design:
 * - Light blue gradient header: avatar + name + ID | Age badge
 * - White card body: condition badge, address, phone, email with icons
 */
const PatientCard = memo(function PatientCard({ patient }: PatientCardProps) {
  const contact = patient.contact[0] ?? {};
  const address = contact.address ?? null;
  const phone = contact.number ?? null;
  const email = contact.email ?? null;

  const formattedId = `ID-${String(patient.patient_id).padStart(4, "0")}`;
  const colors = getIssueColors(patient.medical_issue);
  const issueLabel = patient.medical_issue.charAt(0).toUpperCase() + patient.medical_issue.slice(1);

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 flex flex-col h-full"
    >
      {/* ... (content remains same) */}
      {/* Card header: light blue gradient */}
      <div
        className="px-4 py-3 flex items-center justify-between"
        style={{
          background: "linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)",
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <PatientAvatar patient={patient} size="sm" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate leading-tight">
              {patient.patient_name}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">{formattedId}</p>
          </div>
        </div>
        {/* Age badge */}
        <span className="flex-shrink-0 ml-2 px-2.5 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full shadow-sm">
          Age:{patient.age}
        </span>
      </div>

      {/* Card body: white */}
      <div className="px-4 py-4 space-y-3 flex-1 flex flex-col">
        {/* Medical issue badge */}
        <div className="mb-1">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold border ${colors.bg} ${colors.text} ${colors.border}`}
          >
            {issueLabel}
          </span>
        </div>

        {/* Contact info with improved spacing/icons */}
        <div className="space-y-2.5">
          {/* Address */}
          <div className="flex items-start gap-2.5">
            <div className="w-5 h-5 rounded bg-gray-50 flex items-center justify-center flex-shrink-0">
              <MapPin size={12} className="text-gray-400" />
            </div>
            {address ? (
              <span className="text-xs text-gray-600 leading-relaxed truncate-2-lines">{address}</span>
            ) : (
              <span className="text-xs text-red-400 italic">No address provided</span>
            )}
          </div>

          {/* Phone */}
          <div className="flex items-center gap-2.5">
            <div className="w-5 h-5 rounded bg-gray-50 flex items-center justify-center flex-shrink-0">
              <Phone size={12} className="text-gray-400" />
            </div>
            {phone ? (
              <span className="text-xs text-gray-600">{phone}</span>
            ) : (
              <span className="text-xs text-red-400 italic">No phone provided</span>
            )}
          </div>

          {/* Email */}
          <div className="flex items-center gap-2.5">
            <div className="w-5 h-5 rounded bg-gray-50 flex items-center justify-center flex-shrink-0">
              <Mail size={12} className="text-gray-400" />
            </div>
            {email ? (
              <span className="text-xs text-gray-600 truncate">{email}</span>
            ) : (
              <span className="text-xs text-red-400 italic">No email provided</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default PatientCard;
