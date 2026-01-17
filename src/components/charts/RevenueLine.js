"use client"

import { LineChart, Line, ResponsiveContainer } from "recharts"

const data = [
  { v: 2000 },
  { v: 2200 },
  { v: 2100 },
  { v: 2400 },
  { v: 2600 },
  { v: 3000 },
]

export default function RevenueLine() {
  return (
    <div className="h-14 w-full mt-2">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 10, right: 12, bottom: 0, left: 12 }}
        >
          <Line
            type="natural"
            dataKey="v"
            stroke="#111827" // softer than pure black
            strokeWidth={1.5}
            dot={renderDot}
            activeDot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

/* ------------------ Custom Dot ------------------ */
function renderDot({ cx, cy, index }) {
  const isLast = index === data.length - 1

  return (
    <circle
      cx={cx}
      cy={cy}
      r={isLast ? 3.5 : 2}
      fill="#fff"
      stroke="#111827"
      strokeWidth={1.5}
    />
  )
}
