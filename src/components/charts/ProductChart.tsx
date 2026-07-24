import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import type { Order } from "../../types/order";
import { getTopSellingProducts } from "../../utils/analytics";
import { formatCompactCurrency, formatCurrency } from "../../utils/format";
import ChartCard from "../ChartCard";
import EmptyState from "../EmptyState";

const BAR_COLORS = ["#0d9488", "#14b8a6", "#5eead4", "#99f6e4", "#ccfbf1", "#e2e8f0"];

export default function ProductChart({ orders }: { orders: Order[] }) {
  const data = getTopSellingProducts(orders, 8);

  return (
    <ChartCard title="Top Selling Products" subtitle="By total revenue">
      {data.length === 0 ? (
        <EmptyState />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
          >
            <CartesianGrid stroke="#e2e8f0" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fontSize: 12, fill: "#64748b" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatCompactCurrency(v)}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 12, fill: "#334155" }}
              axisLine={false}
              tickLine={false}
              width={80}
            />
            <Tooltip
              formatter={(value: any) => [formatCurrency(Number(value)), "Revenue"]}
              cursor={{ fill: "#f7f8fb" }}
              contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0", fontSize: 13 }}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={18}>
              {data.map((_, i) => (
                <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </ChartCard>
  );
}
