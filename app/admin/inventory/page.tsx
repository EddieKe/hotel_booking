"use client"

import Link from "next/link"
import { MapPin, Bed } from "lucide-react"
import { useState } from "react"

// Room inventory data
const inventory = [
  { id: "1", name: "Deluxe Ocean View Suite", location: "Kilimani", status: "Available", nextBooking: "Dec 20" },
  {
    id: "2",
    name: "Premium City Studio",
    location: "Kilimani",
    status: "Booked",
    guestName: "Sarah K.",
    checkOut: "Dec 18",
  },
  { id: "3", name: "Garden Terrace Room", location: "Machakos", status: "Available", nextBooking: "Dec 22" },
  { id: "4", name: "Executive Penthouse", location: "Kilimani", status: "Maintenance", eta: "Dec 17" },
  {
    id: "5",
    name: "Countryside Villa",
    location: "Machakos",
    status: "Booked",
    guestName: "David M.",
    checkOut: "Dec 19",
  },
  { id: "6", name: "Cozy Studio", location: "Machakos", status: "Available", nextBooking: "Dec 25" },
]

export default function InventoryPage() {
  const [filterLocation, setFilterLocation] = useState<string>("All")
  const [filterStatus, setFilterStatus] = useState<string>("All")

  const filteredInventory = inventory.filter((room) => {
    const matchesLocation = filterLocation === "All" || room.location === filterLocation
    const matchesStatus = filterStatus === "All" || room.status === filterStatus
    return matchesLocation && matchesStatus
  })

  const StatusChip = ({ status }: { status: string }) => {
    let bgColor = "#00BFFF"
    const textColor = "white"
    let animation = ""

    if (status === "Available") {
      bgColor = "#39FF14"
      animation = "success-pulse"
    } else if (status === "Booked") {
      bgColor = "#FF8C42"
    } else if (status === "Maintenance") {
      bgColor = "#00BFFF"
    }

    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1 ${animation}`}
        style={{ background: bgColor, color: textColor }}
      >
        {status === "Available" && (
          <svg className="h-3 w-3 checkmark-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
        {status}
      </span>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "#1A1A1D" }}>
      {/* Aura Spots */}
      <div className="absolute top-40 right-40 w-[500px] h-[500px] rounded-full aura-spot bg-[#00BFFF]" />
      <div className="absolute bottom-20 left-40 w-[400px] h-[400px] rounded-full aura-spot bg-[#00D4AA]" />

      {/* Header */}
      <header className="glass-card-dark mx-6 mt-6 p-6 relative z-10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Inventory & Room Status</h1>
            <p className="text-white/60">Real-time availability across all locations</p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-[#00BFFF] hover:underline cta-button">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="p-6 relative z-10">
        {/* Filters */}
        <div className="glass-card-dark p-4 mb-6 flex flex-wrap gap-4">
          <div>
            <label className="text-white/70 text-sm mb-2 block">Location</label>
            <div className="flex gap-2">
              {["All", "Kilimani", "Machakos"].map((loc) => (
                <button
                  key={loc}
                  onClick={() => setFilterLocation(loc)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cta-button ${
                    filterLocation === loc ? "bg-[#00BFFF] text-white" : "bg-white/10 text-white/70 hover:bg-white/20"
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-white/70 text-sm mb-2 block">Status</label>
            <div className="flex gap-2">
              {["All", "Available", "Booked", "Maintenance"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cta-button ${
                    filterStatus === status ? "bg-[#00BFFF] text-white" : "bg-white/10 text-white/70 hover:bg-white/20"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Inventory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInventory.map((room) => (
            <div key={room.id} className="glass-card-dark p-6 hover:scale-[1.02] transition-transform cta-button">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Bed className="h-5 w-5 text-[#00BFFF]" />
                  <h3 className="text-lg font-bold text-white">{room.name}</h3>
                </div>
                <StatusChip status={room.status} />
              </div>

              <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
                <MapPin className="h-4 w-4" />
                <span>{room.location}</span>
              </div>

              <div className="pt-4 border-t border-white/10">
                {room.status === "Available" && (
                  <p className="text-white/70 text-sm">
                    Next Booking: <span className="text-white font-semibold">{room.nextBooking}</span>
                  </p>
                )}
                {room.status === "Booked" && (
                  <div className="text-white/70 text-sm">
                    <p>
                      Guest: <span className="text-white font-semibold">{room.guestName}</span>
                    </p>
                    <p>
                      Check-out: <span className="text-white font-semibold">{room.checkOut}</span>
                    </p>
                  </div>
                )}
                {room.status === "Maintenance" && (
                  <p className="text-white/70 text-sm">
                    Ready by: <span className="text-[#00BFFF] font-semibold">{room.eta}</span>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
