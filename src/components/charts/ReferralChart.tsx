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
import { getReferralSourceBreakdown } from "../../utils/analytics";
import { formatNumber } from "../../utils/format";
import ChartCard from "../ChartCard";
import EmptyState from "../EmptyState";

export default function ReferralChart({ orders }: { orders: Order[] }) {
  const data = getReferralSourceBreakdown(orders);

  return (
    <ChartCard title="Referral Sources" subtitle="Orders by acquisition channel">
      {data.length === 0 ? (
        <EmptyState />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: "#64748b" }}
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#64748b" }}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip
              formatter={(value: any) => [`${formatNumber(Number(value))} orders`, ""]}
              cursor={{ fill: "#f7f8fb" }}
              contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0", fontSize: 13 }}
            />
            <Bar dataKey="value" fill="#d97706" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </ChartCard>
  );
}
