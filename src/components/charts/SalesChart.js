"use client"

import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts"
import { Card, CardContent } from "@/components/ui/card"
import useSWR from "swr"
import { fetcher } from "@/lib/api"

export default function SalesChart({ dateRange }) {
  const from = dateRange?.from?.toISOString().split("T")[0]
  const to = dateRange?.to?.toISOString().split("T")[0]

  const { data } = useSWR(
    from && to
      ? `/api/dashboard/sales?from=${from}&to=${to}`
      : "/api/dashboard/sales",
    fetcher
  )

  if (!data) return null

  return (
    <Card>
      <CardContent className="p-6">
        <div className="mb-4">
          <h2 className="font-semibold">Sale Activity - Monthly</h2>
          <p className="text-sm text-muted-foreground">
            Showing total sales for the last 6 months
          </p>
        </div>

        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              <XAxis
                dataKey="month"
                interval={0}
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #e5e7eb",
                }}
              />

              <Area
                type="natural"
                dataKey="sales"
                stroke="#f97316"
                fill="rgba(249, 115, 22, 0.25)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />

              <Area
                type="natural"
                dataKey="profit"
                stroke="#16a34a"
                fill="rgba(22, 163, 74, 0.25)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
