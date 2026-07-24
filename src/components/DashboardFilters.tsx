import { ORDER_STATUSES, type OrderStatus } from "../types/order";

export interface FilterState {
  year: string; // "All" | "2024" etc.
  product: string; // "All" | productName
  status: string; // "All" | OrderStatus
}

interface DashboardFiltersProps {
  filters: FilterState;
  years: number[];
  products: string[];
  onChange: (filters: FilterState) => void;
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex min-w-[150px] flex-1 flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-ink-500">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm text-ink-900 shadow-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function DashboardFilters({
  filters,
  years,
  products,
  onChange,
}: DashboardFiltersProps) {
  const yearOptions = ["All", ...years.map(String)];
  const productOptions = ["All", ...products];
  const statusOptions = ["All", ...(ORDER_STATUSES as OrderStatus[])];

  const hasActiveFilters =
    filters.year !== "All" || filters.product !== "All" || filters.status !== "All";

  return (
    <div className="rounded-xl border border-ink-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <Select
            label="Year"
            value={filters.year}
            options={yearOptions}
            onChange={(v) => onChange({ ...filters, year: v })}
          />
          <Select
            label="Product"
            value={filters.product}
            options={productOptions}
            onChange={(v) => onChange({ ...filters, product: v })}
          />
          <Select
            label="Order Status"
            value={filters.status}
            options={statusOptions}
            onChange={(v) => onChange({ ...filters, status: v })}
          />
        </div>
        {hasActiveFilters && (
          <button
            onClick={() => onChange({ year: "All", product: "All", status: "All" })}
            className="whitespace-nowrap rounded-lg border border-ink-200 px-3 py-2 text-xs font-medium text-ink-700 transition hover:bg-ink-100"
          >
            Reset filters
          </button>
        )}
      </div>
    </div>
  );
}
