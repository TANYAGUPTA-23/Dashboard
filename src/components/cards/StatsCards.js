"use client";

import useSWR from "swr";
import {
  Users,
  Package,
  CreditCard,
  Info,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import RevenueLine from "@/components/charts/RevenueLine";

const fetcher = (url) => fetch(url).then((res) => res.json());

/* ------------------ Sparkline Data ------------------ */
const subscriptionTrend = [40, 36, 42, 35, 38];
const ordersTrend = [22, 28, 24, 30, 26];
const revenueTrend = [60, 63, 67, 70, 74];

/* ------------------ Main Component ------------------ */
export default function StatsCards({ dateRange }) {
  console.log("StatsCards → dateRange:", dateRange);
  const from = dateRange?.from?.toISOString().split("T")[0];
  const to = dateRange?.to?.toISOString().split("T")[0];

  console.log("FROM:", from);
  console.log("TO:", to);

  const { data } = useSWR(
    from && to
      ? `/api/dashboard/metrics?from=${from}&to=${to}`
      : "/api/dashboard/metrics",
    fetcher,
  );

  if (!data) return null;

  return (
    //  OUTER GRID → 3 COLUMNS
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/*  LEFT → 2 COLUMNS → 3 STAT CARDS */}
      <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="New Subscriptions"
          icon={<Users className="h-4 w-4" />}
          value={data.values.subscriptions}
          info="Since last period"
          change={data.isFiltered ? data.growth.subscriptions : null}
          sparkline={<Sparkline data={subscriptionTrend} color="#f97316" />}
        />

        <StatCard
          title="New Orders"
          icon={<Package className="h-4 w-4" />}
          value={data.values.orders}
          info="Since last period"
          change={data.isFiltered ? data.growth.orders : null}
          negative={data.growth?.orders < 0}
          sparkline={<Sparkline data={ordersTrend} color="#14b8a6" />}
        />

        <StatCard
          title="Avg Order Revenue"
          icon={<CreditCard className="h-4 w-4" />}
          value={data.values.avgRevenue}
          info="Since last period"
          change={data.isFiltered ? data.growth.avgRevenue : null}
          sparkline={<Sparkline data={revenueTrend} color="#6366f1" />}
        />
      </div>

      {/*  RIGHT → 1 COLUMN → TOTAL REVENUE */}
      <div className="lg:col-span-1">
        {/*  RIGHT → 1 COLUMN → TOTAL REVENUE */}
        <TotalRevenueCard
          value={data.totalRevenue}
          growth={data.growth?.totalRevenue}
          isFiltered={data.isFiltered}
        />
      </div>
    </div>
  );
}

/* ------------------ Small Stat Card ------------------ */
function StatCard({ title, icon, value, info, change, negative, sparkline }) {
  return (
    <Card>
      <CardContent className="p-6 flex flex-col justify-between h-full">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium">
            {icon}
            {title}
          </div>
          <Info className="h-4 w-4 text-muted-foreground/60" />
        </div>

        {/* Value + Sparkline */}
        <div className="flex items-end justify-between mt-4">
          <div>
            <h2 className="text-3xl font-bold">{value}</h2>
            <p className="text-xs text-muted-foreground mt-1">{info}</p>
          </div>
          <div className="h-10 w-20">{sparkline}</div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-6">
          <button className="inline-flex w-fit self-start rounded-lg bg-muted px-2 py-1 text-sm font-medium hover:bg-muted/80">
            Details
          </button>

          <div
            className={`flex items-center gap-1 text-sm font-medium ${
              negative ? "text-orange-600" : "text-emerald-500"
            }`}
          >
            {change !== null && (
              <>
                {change > 0 ? "+" : ""}
                {change.toFixed(1)}%
                {change < 0 ? <ArrowDownRight /> : <ArrowUpRight />}
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------ Total Revenue Card ------------------ */
function TotalRevenueCard({ value, growth, isFiltered }) {
  return (
    <Card className="lg:col-span-2">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">
            Total Revenue
          </p>
          <Info className="h-4 w-4 text-muted-foreground/60" />
        </div>

        <div className="mt-4">
          <h2 className="text-4xl font-bold">${value}</h2>

          {/* 👉 SHOW ONLY WHEN DATE RANGE IS SELECTED */}
          {isFiltered && growth !== null && (
            <p
              className={`text-xs mt-1 flex items-center gap-1 ${
                growth < 0 ? "text-red-500" : "text-emerald-500"
              }`}
            >
              {growth > 0 ? "+" : ""}
              {growth.toFixed(1)}%
              {growth < 0 ? (
                <ArrowDownRight className="h-4 w-4" />
              ) : (
                <ArrowUpRight className="h-4 w-4" />
              )}
              <span className="text-muted-foreground">from last period</span>
            </p>
          )}

          {/* 👉 DEFAULT (NO FILTER) */}
          {!isFiltered && (
            <p className="text-xs text-muted-foreground mt-1">
              All-time total revenue
            </p>
          )}
        </div>

        <div className="mt-6">
          <RevenueLine />
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------ Sparkline ------------------ */
function Sparkline({ data, color }) {
  const max = Math.max(...data);
  const min = Math.min(...data);

  const points = data
    .map((val, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = ((max - val) / (max - min || 1)) * 30;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 100 30" className="w-full h-full">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        points={points}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
