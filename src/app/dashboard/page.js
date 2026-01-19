"use client"

import { useState } from "react"
import DashboardHeader from "@/components/layout/DashboardHeader"
import StatsCards from "@/components/cards/StatsCards"
import SalesChart from "@/components/charts/SalesChart"
import SubscriptionsChart from "@/components/charts/SubscriptionsChart"
import PaymentsTable from "@/components/tables/PaymentsTable"
import TeamMembers from "@/components/cards/TeamMembers"

export default function DashboardPage() {
  const [dateRange, setDateRange] = useState({
    from: null,
    to: null,
  })

  return (
    <div className="max-w-[1920px] mx-auto p-6 space-y-8">
      <DashboardHeader
        dateRange={dateRange}
        setDateRange={setDateRange}
      />

      <StatsCards dateRange={dateRange} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesChart dateRange={dateRange} />
        </div>
        <SubscriptionsChart dateRange={dateRange} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PaymentsTable dateRange={dateRange} />
        </div>
        <TeamMembers />
      </div>
    </div>
  )
}
