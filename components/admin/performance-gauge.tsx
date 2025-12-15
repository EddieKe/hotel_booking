"use client"

export function PerformanceGauge({ value }: { value: number }) {
  const getColor = (val: number) => {
    if (val >= 90) return "#39FF14"
    if (val >= 75) return "#FFD700"
    return "#FF4444"
  }

  const circumference = 2 * Math.PI * 70
  const strokeDashoffset = circumference - (value / 100) * circumference

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-48 h-48">
        <svg className="transform -rotate-90" width="192" height="192">
          {/* Background circle */}
          <circle cx="96" cy="96" r="70" stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="none" />
          {/* Progress circle */}
          <circle
            cx="96"
            cy="96"
            r="70"
            stroke={getColor(value)}
            strokeWidth="12"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: "stroke-dashoffset 1s ease-in-out",
            }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-white">{value}%</span>
          <span className="text-sm text-white/60">Completion Rate</span>
        </div>
      </div>
    </div>
  )
}
