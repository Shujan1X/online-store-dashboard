// Note: the PRD's sample enums (4 statuses / 4 payment methods) were illustrative.
// The provided Online-Store-Orders.xlsx dataset uses 5 real-world values for each,
// so the types below reflect the actual data rather than the PRD's placeholder list.
export type OrderStatus =
  | "Delivered"
  | "Shipped"
  | "Cancelled"
  | "Returned"
  | "Pending";

export type PaymentMethod =
  | "Credit Card"
  | "Debit Card"
  | "Cash"
  | "Online"
  | "Gift Card";

export type ReferralSource =
  | "Instagram"
  | "Facebook"
  | "Email"
  | "Google"
  | "Referral";

export interface Order {
  orderId: string;
  orderDate: string; // ISO format: "2024-03-15"
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number; // quantity * unitPrice
  orderStatus: OrderStatus;
  paymentMethod: PaymentMethod;
  referralSource: ReferralSource;
}

export const ORDER_STATUSES: OrderStatus[] = [
  "Delivered",
  "Shipped",
  "Cancelled",
  "Returned",
  "Pending",
];
