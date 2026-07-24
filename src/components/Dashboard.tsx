import { useMemo, useState } from "react";
import ordersData from "../data/orders.json";
import type { Order } from "../types/order";
import DashboardFilters, { type FilterState } from "./DashboardFilters";
import KPIBox from "./KPIBox";
import {
  getAverageOrderValue,
  getTotalOrders,
  getTotalQuantitySold,
  getTotalRevenue,
  getUniqueProducts,
  getUniqueYears,
} from "../utils/analytics";
import { formatCurrency, formatNumber } from "../utils/format";
import { AverageIcon, OrdersIcon, QuantityIcon, RevenueIcon } from "./icons";
import RevenueChart from "./charts/RevenueChart";
import ProductChart from "./charts/ProductChart";
import OrderStatusChart from "./charts/OrderStatusChart";
import PaymentChart from "./charts/PaymentChart";
import ReferralChart from "./charts/ReferralChart";
import OrdersColumnChart from "./charts/OrdersColumnChart";

const orders = ordersData as Order[];

const DEFAULT_FILTERS: FilterState = {
  year: "All",
  product: "All",
  status: "All",
};

export default function Dashboard() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const years = useMemo(() => getUniqueYears(orders), []);
  const products = useMemo(() => getUniqueProducts(orders), []);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesYear =
        filters.year === "All" || o.orderDate.slice(0, 4) === filters.year;
      const matchesProduct =
        filters.product === "All" || o.productName === filters.product;
      const matchesStatus =
        filters.status === "All" || o.orderStatus === filters.status;
      return matchesYear && matchesProduct && matchesStatus;
    });
  }, [filters]);

  const totalRevenue = getTotalRevenue(filteredOrders);
  const totalOrders = getTotalOrders(filteredOrders);
  const avgOrderValue = getAverageOrderValue(filteredOrders);
  const totalQuantity = getTotalQuantitySold(filteredOrders);

  return (
    <div className="min-h-screen bg-ink-50">
      <header className="border-b border-ink-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-600">
            Store Performance
          </p>
          <h1 className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
            Online Store Analytics Dashboard
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            {formatNumber(orders.length)} orders on record &middot; filter below to
            narrow the view
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <DashboardFilters
          filters={filters}
          years={years}
          products={products}
          onChange={setFilters}
        />

        <section
          aria-label="Key performance indicators"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <KPIBox
            label="Total Revenue"
            value={formatCurrency(totalRevenue)}
            icon={<RevenueIcon />}
            accent="teal"
          />
          <KPIBox
            label="Total Orders"
            value={formatNumber(totalOrders)}
            icon={<OrdersIcon />}
            accent="indigo"
          />
          <KPIBox
            label="Average Order Value"
            value={formatCurrency(avgOrderValue)}
            icon={<AverageIcon />}
            accent="amber"
          />
          <KPIBox
            label="Total Quantity Sold"
            value={formatNumber(totalQuantity)}
            icon={<QuantityIcon />}
            accent="rose"
          />
        </section>

        <RevenueChart orders={filteredOrders} />

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ProductChart orders={filteredOrders} />
          <OrderStatusChart orders={filteredOrders} />
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PaymentChart orders={filteredOrders} />
          <ReferralChart orders={filteredOrders} />
        </section>

        <OrdersColumnChart orders={filteredOrders} />
      </main>

      <footer className="mx-auto max-w-7xl px-4 pb-8 pt-2 text-center text-xs text-ink-400 sm:px-6 lg:px-8">
        Module 12 Mini Project &middot; Data is local and static, no backend involved.
      </footer>
    </div>
  );
}
