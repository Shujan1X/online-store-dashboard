import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type { Order } from "../../types/order";
import { getRevenueTrend } from "../../utils/analytics";
import { formatCompactCurrency, formatCurrency, formatMonthLabel } from "../../utils/format";
import ChartCard from "../ChartCard";
import EmptyState from "../EmptyState";

export default function RevenueChart({ orders }: { orders: Order[] }) {
  const data = getRevenueTrend(orders).map((d) => ({
    ...d,
    label: formatMonthLabel(d.month),
  }));

  return (
    <ChartCard title="Revenue Trend" subtitle="Monthly revenue over time">
      {data.length === 0 ? (
        <EmptyState />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={data} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: "#64748b" }}
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
              minTickGap={20}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#64748b" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatCompactCurrency(v)}
              width={56}
            />
            <Tooltip
              formatter={(value: any) => [formatCurrency(Number(value)), "Revenue"]}
              contentStyle={{
                borderRadius: 8,
                borderColor: "#e2e8f0",
                fontSize: 13,
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#0d9488"
              strokeWidth={2.5}
              dot={{ r: 3, fill: "#0d9488" }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </ChartCard>
  );
}
