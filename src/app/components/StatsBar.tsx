// src/app/components/StatsBar.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, Thermometer, Brain, Wind, Activity } from "lucide-react";
import type { PatientStats } from "@/app/types/patient";

interface StatsBarProps {
  stats: PatientStats | null;
  className?: string;
}

export default function StatsBar({ stats, className = "" }: StatsBarProps) {
  if (!stats) return null;

  const cards = [
    { label: "Total Patients", value: stats.total, icon: Users, color: "blue" },
    { label: "Fever Cases", value: stats.conditions.fever || 0, icon: Thermometer, color: "red" },
    { label: "Headache", value: stats.conditions.headache || 0, icon: Brain, color: "orange" },
    { label: "Sinusitis", value: stats.conditions.sinusitis || 0, icon: Wind, color: "teal" },
    { label: "Allergic", value: stats.conditions['allergic reaction'] || 0, icon: Activity, color: "amber" },
  ];

  const colorVariants: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    red: "bg-red-50 text-red-600 border-red-100",
    orange: "bg-orange-50 text-orange-600 border-orange-100",
    teal: "bg-teal-50 text-teal-600 border-teal-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
  };

  return (
    <div className={`grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6 ${className}`}>
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className={`bg-white rounded-2xl border ${colorVariants[card.color].split(' ')[2]} shadow-sm p-4 flex items-center gap-3 relative overflow-hidden group hover:shadow-md transition-all duration-300`}
          >
            <div className={`w-12 h-12 rounded-xl ${colorVariants[card.color].split(' ')[0]} flex items-center justify-center flex-shrink-0 relative z-10`}>
              <Icon size={22} className={colorVariants[card.color].split(' ')[1]} />
            </div>
            <div className="relative z-10">
              <p className="text-xl font-bold text-gray-900 leading-tight">{card.value.toLocaleString()}</p>
              <p className="text-xs text-gray-500 font-medium">{card.label}</p>
            </div>
            
            {/* Subtle decorative background icon */}
            <Icon 
              size={64} 
              className={`absolute -right-2 -bottom-2 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 ${colorVariants[card.color].split(' ')[1]}`} 
            />
          </motion.div>
        );
      })}
    </div>
  );
}
