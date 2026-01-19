"use client";

import { BarChart, Bar, ResponsiveContainer } from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import useSWR from "swr";
import { fetcher } from "@/lib/api";

export default function SubscriptionsChart({ dateRange }) {
  const from = dateRange?.from?.toISOString().split("T")[0];
  const to = dateRange?.to?.toISOString().split("T")[0];

  const { data } = useSWR(
    from && to
      ? `/api/dashboard/subscriptions?from=${from}&to=${to}`
      : "/api/dashboard/subscriptions",
    fetcher,
  );

  if (!data) return null;

  return (
    <Card>
      <CardContent className="p-6">
        {/* Title */}
        <h2 className="text-sm font-medium text-muted-foreground mb-1">
          Subscriptions
        </h2>

        {/* TOTAL */}
        <p className="text-2xl font-bold">+{data.total}</p>

        {/* GROWTH (only when date filter applied) */}
        {data.isFiltered && (
          <p className="text-sm text-muted-foreground mb-4">
            {data.growth >= 0 ? "+" : ""}
            {data.growth}% from last period
          </p>
        )}

        {/* Chart */}
        <div className="h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.chart}>
              <Bar dataKey="inactive" fill="#f97316" radius={3} barSize={14} />
              <Bar dataKey="active" fill="#14b8a6" radius={3} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
