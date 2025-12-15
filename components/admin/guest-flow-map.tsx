export function GuestFlowMap() {
  const locations = [
    { name: "Nairobi", percentage: 45, color: "#00BFFF" },
    { name: "Mombasa", percentage: 25, color: "#39FF14" },
    { name: "Kisumu", percentage: 15, color: "#FFD700" },
    { name: "International", percentage: 15, color: "#FF4444" },
  ]

  return (
    <div className="space-y-3">
      {locations.map((location) => (
        <div key={location.name} className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-white">{location.name}</span>
            <span className="font-bold text-white">{location.percentage}%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full transition-all duration-500"
              style={{
                width: `${location.percentage}%`,
                background: location.color,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
