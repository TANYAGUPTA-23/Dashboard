"use client"

import {
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent } from "@/components/ui/card"
import useSWR from "swr"
import { fetcher } from "@/lib/api"

export default function SubscriptionsChart() {
  const { data } = useSWR("/api/dashboard/subscriptions", fetcher)

  if (!data) return null

  return (
    <Card>
      <CardContent className="p-6">
        {/* Title */}
        <h2 className="text-sm font-medium text-muted-foreground mb-1">
          Subscriptions
        </h2>

        {/* Value */}
        <p className="text-2xl font-bold">+2350</p>

        {/* Growth */}
        <p className="text-sm text-muted-foreground mb-4">
          +180.1% from last month
        </p>

        {/* Chart */}
        <div className="h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              {/* Orange first */}
              <Bar
                dataKey="inactive"
                fill="#f97316"
                radius={3}
                barSize={14}
              />

              {/* Teal second */}
              <Bar
                dataKey="active"
                fill="#14b8a6"
                radius={3}
                barSize={14}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
