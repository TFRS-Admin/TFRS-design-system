"use client";

import AppDashboardShell, {
  sampleDashboardSeries,
  type DashboardOrder,
} from "./Component";

const orders: DashboardOrder[] = [
  {
    id: "HL-48213",
    customer: "Maren Okafor",
    email: "maren@fieldnote.studio",
    status: "paid",
    channel: "Direct",
    date: "2026-10-08",
    amount: 24_800, // minor units
  },
  {
    id: "HL-48212",
    customer: "Tomás Reyes",
    email: "tomas@kilnworks.co",
    status: "pending",
    channel: "Partner",
    date: "2026-10-08",
    amount: 112_000,
  },
  {
    id: "HL-48211",
    customer: "Ines Halvorsen",
    email: "ines@northpier.no",
    status: "paid",
    channel: "Organic",
    date: "2026-10-07",
    amount: 8_900,
  },
];

export default function Dashboard() {
  return (
    <div className="h-screen w-full">
      <AppDashboardShell
        workspace={{ name: "Halcyon", plan: "Scale plan" }}
        user={{ name: "Rhea Castillo", email: "rhea@halcyon.app" }}
        orders={orders}
        getSeries={sampleDashboardSeries}
        onNavigate={(id) => console.log("navigate", id)}
        onRangeChange={(range) => console.log("range", range)}
      />
    </div>
  );
}
