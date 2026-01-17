"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import {
  LayoutDashboard,
  BarChart3,
  FileText,
  Bell,
  Download,
  Calendar as CalendarIcon,
} from "lucide-react"

export default function DashboardHeader() {
  const [date, setDate] = useState(null)

  return (
    <div className="flex flex-col gap-3">
      {/* Top Row */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>

        <div className="flex items-center gap-2">
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">
                <CalendarIcon className="mr-2 h-4 w-4" />
                Pick a date
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Tabs */}
      <div className="inline-flex w-fit  rounded-lg bg-muted p-1">
        <Tab active icon={LayoutDashboard}>
          Overview
        </Tab>
        <Tab icon={BarChart3}>Analytics</Tab>
        <Tab icon={FileText}>Reports</Tab>
        <Tab icon={Bell}>Notifications</Tab>
      </div>
    </div>
  )
}

function Tab({ children, icon: Icon, active }) {
  return (
    <button
      className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition ${
        active
          ? "bg-white shadow text-foreground"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      <Icon className="h-4 w-4" />
      {children}
    </button>
  )
}
