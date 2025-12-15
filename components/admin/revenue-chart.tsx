"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"

const data = [
  { month: "Jul", revenue: 280000, savings: 42000 },
  { month: "Aug", revenue: 320000, savings: 48000 },
  { month: "Sep", revenue: 380000, savings: 57000 },
  { month: "Oct", revenue: 420000, savings: 63000 },
  { month: "Nov", revenue: 450000, savings: 67500 },
  { month: "Dec", revenue: 520000, savings: 78000 },
]

export function RevenueChart() {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="month" stroke="#F0F4F8" />
          <YAxis stroke="#F0F4F8" />
          <Tooltip
            contentStyle={{
              background: "rgba(26, 26, 29, 0.9)",
              border: "1px solid rgba(0, 191, 255, 0.3)",
              borderRadius: "8px",
              color: "#F0F4F8",
            }}
          />
          <Line type="monotone" dataKey="revenue" stroke="#00BFFF" strokeWidth={3} dot={{ fill: "#00BFFF", r: 4 }} />
          <Line
            type="monotone"
            dataKey="savings"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: "rgba(255,255,255,0.4)", r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ background: "#00BFFF" }} />
          <span className="text-sm text-white/60">Direct Revenue</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-1 rounded" style={{ background: "rgba(255,255,255,0.4)" }} />
          <span className="text-sm text-white/60">Airbnb Savings</span>
        </div>
      </div>
    </div>
  )
}
