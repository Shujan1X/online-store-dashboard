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
import { getPaymentMethodBreakdown } from "../../utils/analytics";
import { formatCompactCurrency, formatCurrency } from "../../utils/format";
import ChartCard from "../ChartCard";
import EmptyState from "../EmptyState";

export default function PaymentChart({ orders }: { orders: Order[] }) {
  const data = getPaymentMethodBreakdown(orders);

  return (
    <ChartCard title="Payment Methods" subtitle="Revenue by payment type">
      {data.length === 0 ? (
        <EmptyState />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: "#64748b" }}
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
              interval={0}
              angle={-15}
              textAnchor="end"
              height={40}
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
              cursor={{ fill: "#f7f8fb" }}
              contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0", fontSize: 13 }}
            />
            <Bar dataKey="value" fill="#4f46e5" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </ChartCard>
  );
}
