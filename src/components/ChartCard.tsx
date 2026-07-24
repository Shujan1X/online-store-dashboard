import type { ReactNode } from "react";

export default function ChartCard({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col rounded-xl border border-ink-200 bg-white p-5 shadow-sm ${className}`}
    >
      <div className="mb-4">
        <h3 className="font-display text-base font-semibold text-ink-900">
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs text-ink-500">{subtitle}</p>
        )}
      </div>
      <div className="min-h-[240px] flex-1">{children}</div>
    </div>
  );
}
