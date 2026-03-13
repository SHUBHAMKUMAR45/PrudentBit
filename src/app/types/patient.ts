// src/app/types/patient.ts

export interface PatientContact {
  address: string;
  number: string;
  email: string;
}

export interface Patient {
  patient_id: number;
  patient_name: string;
  age: number;
  photo_url: string | null;
  contact: PatientContact[];
  medical_issue: string;
}

export interface PatientStats {
  total: number;
  conditions: Record<string, number>;
}

export type SortField = "patient_name" | "age" | "medical_issue" | "patient_id";
export type SortOrder = "asc" | "desc";
export type ViewMode = "card" | "row";

export interface PatientsApiResponse {
  data: Patient[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  stats?: PatientStats;
}

export const MEDICAL_ISSUES = [
  "allergic reaction",
  "broken arm",
  "ear infection",
  "fever",
  "headache",
  "rash",
  "sinusitis",
  "sore throat",
  "sprained ankle",
  "stomach ache",
] as const;

export type MedicalIssue = (typeof MEDICAL_ISSUES)[number] | "";

/** Issue → badge style classes (matches Figma palette) */
export const ISSUE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  fever:               { bg: "bg-red-100",     text: "text-red-700",    border: "border-red-200" },
  headache:            { bg: "bg-orange-100",  text: "text-orange-700", border: "border-orange-200" },
  "sore throat":       { bg: "bg-yellow-100",  text: "text-yellow-800", border: "border-yellow-200" },
  rash:                { bg: "bg-pink-100",    text: "text-pink-700",   border: "border-pink-200" },
  "ear infection":     { bg: "bg-cyan-100",    text: "text-cyan-800",   border: "border-cyan-200" },
  sinusitis:           { bg: "bg-gray-100",    text: "text-gray-700",   border: "border-gray-200" },
  "stomach ache":      { bg: "bg-green-100",   text: "text-green-800",  border: "border-green-200" },
  "broken arm":        { bg: "bg-slate-100",   text: "text-slate-700",  border: "border-slate-200" },
  "sprained ankle":    { bg: "bg-teal-100",    text: "text-teal-800",   border: "border-teal-200" },
  "allergic reaction": { bg: "bg-amber-100",   text: "text-amber-800",  border: "border-amber-200" },
};

export function getIssueColors(issue: string) {
  return ISSUE_COLORS[issue.toLowerCase()] ?? { bg: "bg-indigo-100", text: "text-indigo-700", border: "border-indigo-200" };
}

export const AVATAR_COLORS = [
  "bg-violet-500", "bg-blue-500", "bg-emerald-500", "bg-rose-500",
  "bg-amber-500",  "bg-cyan-500", "bg-fuchsia-500", "bg-teal-500",
  "bg-sky-500",    "bg-lime-500",
];

export function getAvatarColor(id: number): string {
  return AVATAR_COLORS[id % AVATAR_COLORS.length];
}

export function getInitials(name: string): string {
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}
