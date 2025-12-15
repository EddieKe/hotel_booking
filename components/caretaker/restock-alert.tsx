import { AlertTriangle, Package } from "lucide-react"

interface RestockAlertProps {
  item: string
  daysRemaining: number
  percentage: number
}

export function RestockAlert({ item, daysRemaining, percentage }: RestockAlertProps) {
  const getUrgencyColor = () => {
    if (daysRemaining <= 3) return "#FF4444"
    if (daysRemaining <= 5) return "#FFD700"
    return "#39FF14"
  }

  return (
    <div className="glass-card-dark p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg" style={{ background: `${getUrgencyColor()}20` }}>
            <Package className="h-5 w-5" style={{ color: getUrgencyColor() }} />
          </div>
          <div>
            <h3 className="font-bold text-white">{item}</h3>
            <p className="text-sm text-white/60">Estimated {daysRemaining} days remaining</p>
          </div>
        </div>

        {daysRemaining <= 3 && <AlertTriangle className="h-5 w-5" style={{ color: "#FF4444" }} />}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-white/60">Usage Level</span>
          <span className="font-bold text-white">{percentage}%</span>
        </div>

        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full transition-all duration-500"
            style={{
              width: `${percentage}%`,
              background: getUrgencyColor(),
            }}
          />
        </div>
      </div>
    </div>
  )
}
