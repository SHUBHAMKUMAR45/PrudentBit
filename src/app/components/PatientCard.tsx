// src/app/components/PatientCard.tsx
"use client";

import React, { useState, memo } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import type { Patient } from "@/app/types/patient";
import { getIssueColors, getAvatarColor, getInitials } from "@/app/types/patient";

interface PatientCardProps {
  patient: Patient;
}

/**
 * Individual patient card for the card grid view.
 * Wrapped in React.memo to prevent unnecessary re-renders when
 * the parent re-renders but this patient's data hasn't changed.
 */
const PatientCard = memo(function PatientCard({ patient }: PatientCardProps) {
  const [imgError, setImgError] = useState(false);

  const contact = patient.contact[0];
  const colors = getIssueColors(patient.medical_issue);
  const avatarBg = getAvatarColor(patient.patient_id);
  const initials = getInitials(patient.patient_name);
  const showImg = patient.photo_url && !imgError;

  return (
    <article className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-blue-100 transition-all duration-200 hover:-translate-y-0.5 overflow-hidden flex flex-col">

      {/* Top colored strip based on medical issue */}
      <div className={`h-1 w-full ${colors.dot}`} />

      {/* Header */}
      <div className="px-5 pt-4 pb-3 flex items-start gap-3">
        {/* Avatar */}
        <div className="flex-shrink-0 relative">
          {showImg ? (
            <img
              src={patient.photo_url!}
              alt={patient.patient_name}
              onError={() => setImgError(true)}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow"
            />
          ) : (
            <div className={`w-12 h-12 rounded-full ${avatarBg} flex items-center justify-center ring-2 ring-white shadow`}>
              <span className="text-white font-bold text-sm">{initials}</span>
            </div>
          )}
        </div>

        {/* Name & ID */}
        <div className="flex-1 min-w-0 pt-0.5">
          <h3 className="font-semibold text-gray-900 text-sm leading-tight truncate">
            {patient.patient_name}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            ID #{String(patient.patient_id).padStart(4, "0")}
          </p>
        </div>

        {/* Age badge */}
        <div className="flex-shrink-0 text-center bg-slate-50 rounded-xl px-2.5 py-1.5 border border-slate-100">
          <p className="text-base font-bold text-slate-700 leading-none">{patient.age}</p>
          <p className="text-[10px] text-slate-400 leading-none mt-0.5">yrs</p>
        </div>
      </div>

      {/* Condition badge */}
      <div className="px-5 pb-3">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${colors.bg} ${colors.text}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${colors.dot} flex-shrink-0`} />
          {patient.medical_issue}
        </span>
      </div>

      {/* Divider */}
      <div className="mx-5 border-t border-gray-50" />

      {/* Contact info */}
      <div className="px-5 py-3 flex flex-col gap-2 flex-1">
        {contact?.address && (
          <div className="flex items-start gap-2">
            <MapPin size={12} className="text-gray-300 mt-0.5 flex-shrink-0" />
            <span className="text-xs text-gray-500 leading-snug line-clamp-1">{contact.address}</span>
          </div>
        )}
        {contact?.number && (
          <div className="flex items-center gap-2">
            <Phone size={12} className="text-gray-300 flex-shrink-0" />
            <a href={`tel:${contact.number}`} className="text-xs text-gray-500 hover:text-blue-600 transition-colors">
              {contact.number}
            </a>
          </div>
        )}
        {contact?.email && (
          <div className="flex items-center gap-2">
            <Mail size={12} className="text-gray-300 flex-shrink-0" />
            <a href={`mailto:${contact.email}`} className="text-xs text-blue-500 hover:text-blue-700 transition-colors truncate">
              {contact.email}
            </a>
          </div>
        )}
      </div>
    </article>
  );
});

export default PatientCard;
