import { Key, Droplets, Wifi, Phone } from "lucide-react"

const guideItems = [
  {
    icon: Key,
    title: "Lockbox Access",
    description: "Located at the main entrance. Code will be sent via SMS.",
    videoPlaceholder: "/smart-lockbox-on-door.jpg",
  },
  {
    icon: Droplets,
    title: "Shower Controls",
    description: "Digital temperature control - blue for cold, red for hot.",
    videoPlaceholder: "/modern-digital-shower-controls.jpg",
  },
  {
    icon: Wifi,
    title: "Wi-Fi Connection",
    description: "Network: LuxuryStays_5G | Password on welcome card",
    videoPlaceholder: "/wifi-router-with-credentials.jpg",
  },
  {
    icon: Phone,
    title: "Emergency Contact",
    description: "24/7 support available at +254 XXX XXX XXX",
    videoPlaceholder: "/emergency-contact-phone.jpg",
  },
]

export function PropertyGuide() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {guideItems.map((item, index) => (
        <div key={index} className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg" style={{ background: "#00BFFF20" }}>
              <item.icon className="h-5 w-5" style={{ color: "#00BFFF" }} />
            </div>
            <h3 className="font-bold text-[#1A1A1D]">{item.title}</h3>
          </div>

          <div className="rounded-lg overflow-hidden border border-[#1A1A1D]/10">
            <img
              src={item.videoPlaceholder || "/placeholder.svg"}
              alt={item.title}
              className="w-full h-40 object-cover"
            />
          </div>

          <p className="text-sm text-[#1A1A1D]/70">{item.description}</p>
        </div>
      ))}
    </div>
  )
}
