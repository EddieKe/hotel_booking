"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface DayPrice {
  day: number
  price: number
  demand: "low" | "medium" | "high"
}

interface PricingCalendarProps {
  onDateSelect?: (dates: { checkIn: string; checkOut: string; nights: number; total: number }) => void
}

export function PricingCalendar({ onDateSelect }: PricingCalendarProps) {
  const [currentMonth] = useState("January 2025")
  const [checkInDay, setCheckInDay] = useState<number | null>(null)
  const [checkOutDay, setCheckOutDay] = useState<number | null>(null)

  const days: DayPrice[] = Array.from({ length: 31 }, (_, i) => ({
    day: i + 1,
    price: 12500 + Math.floor(Math.random() * 6000),
    demand: ["low", "medium", "high"][Math.floor(Math.random() * 3)] as "low" | "medium" | "high",
  }))

  const getDemandColor = (demand: string) => {
    if (demand === "low") return "#39FF14"
    if (demand === "medium") return "#FFD700"
    return "#FF4444"
  }

  const handleDayClick = (day: DayPrice) => {
    if (!checkInDay) {
      setCheckInDay(day.day)
      setCheckOutDay(null)
    } else if (!checkOutDay && day.day > checkInDay) {
      setCheckOutDay(day.day)

      // Calculate total and notify parent
      const nights = day.day - checkInDay
      const avgPrice =
        days.filter((d) => d.day >= checkInDay && d.day <= day.day).reduce((sum, d) => sum + d.price, 0) / (nights + 1)

      if (onDateSelect) {
        onDateSelect({
          checkIn: `Jan ${checkInDay}`,
          checkOut: `Jan ${day.day}`,
          nights,
          total: Math.round(avgPrice),
        })
      }
    } else {
      // Reset selection
      setCheckInDay(day.day)
      setCheckOutDay(null)
    }
  }

  const isSelected = (day: number) => {
    if (!checkInDay) return false
    if (!checkOutDay) return day === checkInDay
    return day >= checkInDay && day <= checkOutDay
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button className="p-2 hover:bg-[#1A1A1D]/5 rounded">
          <ChevronLeft className="h-5 w-5 text-[#1A1A1D]" />
        </button>
        <h3 className="font-bold text-[#1A1A1D]">{currentMonth}</h3>
        <button className="p-2 hover:bg-[#1A1A1D]/5 rounded">
          <ChevronRight className="h-5 w-5 text-[#1A1A1D]" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-center text-xs font-medium text-[#1A1A1D]/60 mb-2">
            {day}
          </div>
        ))}

        {days.map((day) => (
          <button
            key={day.day}
            onClick={() => handleDayClick(day)}
            className={`aspect-square p-2 rounded-lg hover:scale-105 transition-transform ${
              isSelected(day.day) ? "ring-2 ring-[#00BFFF]" : ""
            }`}
            style={{
              background: isSelected(day.day)
                ? "#00BFFF"
                : `linear-gradient(135deg, rgba(255,255,255,0.9) 0%, ${getDemandColor(day.demand)}20 100%)`,
              border: `1px solid ${isSelected(day.day) ? "#00BFFF" : getDemandColor(day.demand) + "40"}`,
            }}
          >
            <div className={`text-xs font-bold ${isSelected(day.day) ? "text-white" : "text-[#1A1A1D]"}`}>
              {day.day}
            </div>
            <div className={`text-xs ${isSelected(day.day) ? "text-white/90" : "text-[#1A1A1D]/70"}`}>
              {(day.price / 1000).toFixed(1)}K
            </div>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4 mt-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ background: "#39FF14" }} />
          <span className="text-[#1A1A1D]/70">Low Demand</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ background: "#FFD700" }} />
          <span className="text-[#1A1A1D]/70">Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ background: "#FF4444" }} />
          <span className="text-[#1A1A1D]/70">High Demand</span>
        </div>
      </div>
    </div>
  )
}
