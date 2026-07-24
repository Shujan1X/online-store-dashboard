import type { Order } from "../types/order";

export interface MonthPoint {
  month: string; // "YYYY-MM"
  value: number;
}

export interface NamedValue {
  name: string;
  value: number;
}

const monthKey = (isoDate: string) => isoDate.slice(0, 7); // "YYYY-MM"

const sortByMonth = (a: MonthPoint, b: MonthPoint) =>
  a.month.localeCompare(b.month);

export function getTotalRevenue(orders: Order[]): number {
  return orders.reduce((sum, o) => sum + o.totalPrice, 0);
}

export function getTotalOrders(orders: Order[]): number {
  return orders.length;
}

export function getAverageOrderValue(orders: Order[]): number {
  const totalOrders = getTotalOrders(orders);
  if (totalOrders === 0) return 0;
  return getTotalRevenue(orders) / totalOrders;
}

export function getTotalQuantitySold(orders: Order[]): number {
  return orders.reduce((sum, o) => sum + o.quantity, 0);
}

export function getRevenueTrend(orders: Order[]): MonthPoint[] {
  const byMonth = new Map<string, number>();
  for (const o of orders) {
    const key = monthKey(o.orderDate);
    byMonth.set(key, (byMonth.get(key) ?? 0) + o.totalPrice);
  }
  return Array.from(byMonth, ([month, value]) => ({ month, value })).sort(
    sortByMonth
  );
}

export function getMonthlyOrders(orders: Order[]): MonthPoint[] {
  const byMonth = new Map<string, number>();
  for (const o of orders) {
    const key = monthKey(o.orderDate);
    byMonth.set(key, (byMonth.get(key) ?? 0) + 1);
  }
  return Array.from(byMonth, ([month, value]) => ({ month, value })).sort(
    sortByMonth
  );
}

export function getTopSellingProducts(
  orders: Order[],
  limit = 8
): NamedValue[] {
  const byProduct = new Map<string, number>();
  for (const o of orders) {
    byProduct.set(
      o.productName,
      (byProduct.get(o.productName) ?? 0) + o.totalPrice
    );
  }
  return Array.from(byProduct, ([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, limit);
}

export function getOrderStatusBreakdown(orders: Order[]): NamedValue[] {
  const byStatus = new Map<string, number>();
  for (const o of orders) {
    byStatus.set(o.orderStatus, (byStatus.get(o.orderStatus) ?? 0) + 1);
  }
  return Array.from(byStatus, ([name, value]) => ({ name, value })).sort(
    (a, b) => b.value - a.value
  );
}

export function getPaymentMethodBreakdown(orders: Order[]): NamedValue[] {
  const byMethod = new Map<string, number>();
  for (const o of orders) {
    byMethod.set(
      o.paymentMethod,
      (byMethod.get(o.paymentMethod) ?? 0) + o.totalPrice
    );
  }
  return Array.from(byMethod, ([name, value]) => ({ name, value })).sort(
    (a, b) => b.value - a.value
  );
}

export function getReferralSourceBreakdown(orders: Order[]): NamedValue[] {
  const bySource = new Map<string, number>();
  for (const o of orders) {
    bySource.set(
      o.referralSource,
      (bySource.get(o.referralSource) ?? 0) + 1
    );
  }
  return Array.from(bySource, ([name, value]) => ({ name, value })).sort(
    (a, b) => b.value - a.value
  );
}

export function getUniqueYears(orders: Order[]): number[] {
  const years = new Set(orders.map((o) => Number(o.orderDate.slice(0, 4))));
  return Array.from(years).sort((a, b) => b - a);
}

export function getUniqueProducts(orders: Order[]): string[] {
  const products = new Set(orders.map((o) => o.productName));
  return Array.from(products).sort();
}
