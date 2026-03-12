// src/app/components/StatsBar.tsx
"use client";

import React, { memo } from "react";
import { Users, Activity, Stethoscope, Calendar } from "lucide-react";

interface StatsBarProps {
  filteredTotal: number;
}

/**
 * Summary stats displayed at the top of the dashboard.
 * Memoized since values rarely change.
 */
const StatsBar = memo(function StatsBar({ filteredTotal }: StatsBarProps) {
  const stats = [
    {
      label: "Total Patients",
      value: "1,000",
      icon: Users,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      borderColor: "border-blue-100",
    },
    {
      label: "Filtered Results",
      value: filteredTotal.toLocaleString(),
      icon: Activity,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      borderColor: "border-emerald-100",
    },
    {
      label: "Conditions",
      value: "10",
      icon: Stethoscope,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
      borderColor: "border-purple-100",
    },
    {
      label: "Age Range",
      value: "5 – 100",
      icon: Calendar,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      borderColor: "border-amber-100",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
      {stats.map(({ label, value, icon: Icon, iconBg, iconColor, borderColor }) => (
        <div key={label} className={`bg-white rounded-2xl border ${borderColor} shadow-sm p-4 flex items-center gap-3`}>
          <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
            <Icon size={18} className={iconColor} />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900 leading-tight">{value}</p>
            <p className="text-xs text-gray-400">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
});

export default StatsBar;
