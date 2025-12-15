import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MapPin } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface RoomFeature {
  icon: LucideIcon
  label: string
}

interface Room {
  id: string
  name: string
  image: string
  price: number
  features: RoomFeature[]
  location: string
}

export function RoomCard({ room }: { room: Room }) {
  return (
    <Link href={`/guest/${room.id}`}>
      <div className="room-card glass-card-light overflow-hidden hover:scale-[1.02] transition-all duration-300 cursor-pointer group relative">
        <div className="chromatic-blur-bg absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="relative h-64 overflow-hidden">
          <Image
            src={room.image || "/placeholder.svg"}
            alt={room.name}
            fill
            className="object-cover hover-lift-image"
          />

          <div className="absolute top-4 right-4 glass-card-light px-3 py-1 flex items-center gap-1">
            <MapPin className="h-3 w-3 text-[#00BFFF]" />
            <span className="text-xs font-semibold text-[#1A1A1D]">{room.location}</span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-[#1A1A1D] mb-3">{room.name}</h3>

          <div className="grid grid-cols-2 gap-2 mb-4">
            {room.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <feature.icon className="h-4 w-4 text-[#1A1A1D]/60" />
                <span className="text-sm text-[#1A1A1D]/70">{feature.label}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="relative price-container">
              <div>
                <span className="text-2xl font-bold text-[#1A1A1D]">KSh {room.price.toLocaleString()}</span>
                <span className="text-sm text-[#1A1A1D]/60">/night</span>
              </div>
              <div className="price-tooltip">Price Anchored: Peak demand rate</div>
            </div>

            <Button style={{ background: "#00BFFF" }} className="text-white cta-button">
              Explore & Book
            </Button>
          </div>
        </div>
      </div>
    </Link>
  )
}
