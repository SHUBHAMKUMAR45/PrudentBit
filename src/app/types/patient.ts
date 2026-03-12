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

export type SortField = "patient_name" | "age" | "medical_issue" | "patient_id";
export type SortOrder = "asc" | "desc";
export type ViewMode = "card" | "row";

export interface PatientsApiResponse {
  data: Patient[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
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

/** Issue → Tailwind badge color classes */
export const ISSUE_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
  fever:               { bg: "bg-red-50",     text: "text-red-700",    dot: "bg-red-400" },
  headache:            { bg: "bg-orange-50",  text: "text-orange-700", dot: "bg-orange-400" },
  "sore throat":       { bg: "bg-yellow-50",  text: "text-yellow-700", dot: "bg-yellow-400" },
  rash:                { bg: "bg-pink-50",    text: "text-pink-700",   dot: "bg-pink-400" },
  "ear infection":     { bg: "bg-purple-50",  text: "text-purple-700", dot: "bg-purple-400" },
  sinusitis:           { bg: "bg-blue-50",    text: "text-blue-700",   dot: "bg-blue-400" },
  "stomach ache":      { bg: "bg-green-50",   text: "text-green-700",  dot: "bg-green-400" },
  "broken arm":        { bg: "bg-slate-50",   text: "text-slate-700",  dot: "bg-slate-400" },
  "sprained ankle":    { bg: "bg-teal-50",    text: "text-teal-700",   dot: "bg-teal-400" },
  "allergic reaction": { bg: "bg-amber-50",   text: "text-amber-700",  dot: "bg-amber-400" },
};

export function getIssueColors(issue: string) {
  return ISSUE_COLORS[issue.toLowerCase()] ?? { bg: "bg-indigo-50", text: "text-indigo-700", dot: "bg-indigo-400" };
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
