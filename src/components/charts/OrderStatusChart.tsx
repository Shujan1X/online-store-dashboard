import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import type { Order } from "../../types/order";
import { getOrderStatusBreakdown } from "../../utils/analytics";
import { formatNumber } from "../../utils/format";
import ChartCard from "../ChartCard";
import EmptyState from "../EmptyState";

const STATUS_COLORS: Record<string, string> = {
  Delivered: "#0d9488",
  Shipped: "#4f46e5",
  Pending: "#d97706",
  Cancelled: "#dc2626",
  Returned: "#94a3b8",
};

export default function OrderStatusChart({ orders }: { orders: Order[] }) {
  const data = getOrderStatusBreakdown(orders);

  return (
    <ChartCard title="Order Status" subtitle="Share of orders by status">
      {data.length === 0 ? (
        <EmptyState />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={2}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={STATUS_COLORS[entry.name] ?? "#94a3b8"}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: any) => [`${formatNumber(Number(value))} orders`, ""]}
              contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0", fontSize: 13 }}
            />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 12, color: "#334155" }}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </ChartCard>
  );
}
