import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react"

interface MetricCardProps {
  title: string
  value: string
  change: string
  icon: LucideIcon
  trend: "up" | "down"
}

export function MetricCard({ title, value, change, icon: Icon, trend }: MetricCardProps) {
  return (
    <div className="glass-card-dark p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 rounded-lg" style={{ background: "#00BFFF20" }}>
          <Icon className="h-6 w-6" style={{ color: "#00BFFF" }} />
        </div>
        <div className="flex items-center gap-1">
          {trend === "up" ? (
            <TrendingUp className="h-4 w-4" style={{ color: "#39FF14" }} />
          ) : (
            <TrendingDown className="h-4 w-4" style={{ color: "#FF4444" }} />
          )}
          <span className="text-sm font-bold" style={{ color: trend === "up" ? "#39FF14" : "#FF4444" }}>
            {change}
          </span>
        </div>
      </div>

      <h3 className="text-white/60 text-sm mb-1">{title}</h3>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  )
}
