import type { ReactNode } from "react";

interface KPIBoxProps {
  label: string;
  value: string;
  icon: ReactNode;
  accent: "teal" | "indigo" | "amber" | "rose";
}

const accentStyles: Record<KPIBoxProps["accent"], string> = {
  teal: "bg-teal-100 text-teal-600",
  indigo: "bg-indigo-100 text-indigo-600",
  amber: "bg-amber-100 text-amber-600",
  rose: "bg-rose-100 text-rose-600",
};

export default function KPIBox({ label, value, icon, accent }: KPIBoxProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-ink-200 bg-white p-5 shadow-sm">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${accentStyles[accent]}`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-medium uppercase tracking-wide text-ink-500">
          {label}
        </p>
        <p className="font-display text-2xl font-semibold text-ink-900 tabular-nums">
          {value}
        </p>
      </div>
    </div>
  );
}
