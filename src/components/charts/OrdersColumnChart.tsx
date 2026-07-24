import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type { Order } from "../../types/order";
import { getMonthlyOrders } from "../../utils/analytics";
import { formatMonthLabel, formatNumber } from "../../utils/format";
import ChartCard from "../ChartCard";
import EmptyState from "../EmptyState";

export default function OrdersColumnChart({ orders }: { orders: Order[] }) {
  const data = getMonthlyOrders(orders).map((d) => ({
    ...d,
    label: formatMonthLabel(d.month),
  }));

  return (
    <ChartCard title="Monthly Orders" subtitle="Order volume over time">
      {data.length === 0 ? (
        <EmptyState />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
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
              width={36}
            />
            <Tooltip
              formatter={(value: any) => [`${formatNumber(Number(value))} orders`, ""]}
              cursor={{ fill: "#f7f8fb" }}
              contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0", fontSize: 13 }}
            />
            <Bar dataKey="value" fill="#14b8a6" radius={[4, 4, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </ChartCard>
  );
}
