import { Star } from "lucide-react"
import Image from "next/image"

interface TestimonialCardProps {
  name: string
  location: string
  rating: number
  text: string
  avatar: string
}

export function TestimonialCard({ name, location, rating, text, avatar }: TestimonialCardProps) {
  return (
    <div className="glass-card-dark p-6 hover:scale-105 transition-transform cta-button">
      <div className="flex items-center gap-4 mb-4">
        <div className="relative w-12 h-12 rounded-full overflow-hidden">
          <Image src={avatar || "/placeholder.svg"} alt={name} fill className="object-cover" />
        </div>
        <div>
          <h5 className="text-white font-semibold">{name}</h5>
          <p className="text-white/60 text-sm">{location}</p>
        </div>
      </div>

      <div className="flex gap-1 mb-3">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-[#FFD700] text-[#FFD700]" />
        ))}
      </div>

      <p className="text-white/80 text-sm leading-relaxed">{text}</p>
    </div>
  )
}
