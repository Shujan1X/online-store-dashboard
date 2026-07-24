# Online Store Analytics Dashboard

A responsive analytics dashboard that turns raw online store order data into KPI cards and interactive charts — filterable by year, product, and order status. Built as a Module 12 mini project.

![Dashboard screenshot](./screenshot.png)

## Live Demo

- **Live app:** _add your Vercel URL here after deploying_
- **Repo:** _add your GitHub URL here_

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Data | Local static JSON (converted from the source Excel export, no backend/API) |

## Features

- 4 KPI cards — Total Revenue, Total Orders, Average Order Value, Total Quantity Sold
- 6 interactive charts — Revenue Trend, Top Selling Products, Order Status, Payment Methods, Referral Sources, Monthly Orders
- 3 independent filters (Year, Product, Order Status) that combine with AND logic and drive every KPI and chart from a single filtered dataset
- Graceful empty states when a filter combination returns zero orders
- Fully responsive layout, down to 375px mobile width
- No backend, database, auth, or external API calls — everything runs client-side against a local JSON file

## Local Setup

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To produce a production build:

```bash
npm run build
npm run preview
```

## Folder Structure

```
src/
  components/
    charts/
      RevenueChart.tsx
      ProductChart.tsx
      OrderStatusChart.tsx
      PaymentChart.tsx
      ReferralChart.tsx
      OrdersColumnChart.tsx
    ChartCard.tsx
    Dashboard.tsx
    DashboardFilters.tsx
    EmptyState.tsx
    KPIBox.tsx
    icons.tsx
  data/
    orders.json
  types/
    order.ts
  utils/
    analytics.ts
    format.ts
  App.tsx
  index.css
  main.tsx
```

## Data Notes

`src/data/orders.json` was generated from the provided `Online-Store-Orders.xlsx` export (1,200 orders, Jan 2023 – Jun 2025). The source file included a few extra operational columns (customer ID, shipping address, tracking number, coupon code, items in cart) that aren't relevant to this dashboard's scope and were dropped during conversion; only the fields defined in `src/types/order.ts` were kept.

One deviation from the original PRD's sample data shape: the real dataset uses 5 order statuses (`Delivered`, `Shipped`, `Cancelled`, `Returned`, `Pending`) and 5 payment methods (`Credit Card`, `Debit Card`, `Cash`, `Online`, `Gift Card`), rather than the PRD's illustrative 4-value examples. The types and filter dropdowns reflect the real data.

## Future Enhancements

- Date-range picker instead of / in addition to a single-year filter
- CSV export of the currently filtered view
- Saved filter presets
- Drill-down from a chart segment straight into a filtered order list
