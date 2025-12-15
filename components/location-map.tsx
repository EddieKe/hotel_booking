"use client"

import { MapPin } from "lucide-react"
import Link from "next/link"

export function LocationMap() {
  return (
    <div className="glass-card-dark p-8">
      {/* Simple map visualization */}
      <div className="relative h-96 rounded-lg overflow-hidden bg-[#1A1A1D]/50 border border-white/10">
        {/* Decorative map background */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,191,255,0.2)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Location Pins */}
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2">
          <Link href="/guest?location=kilimani" className="group cta-button">
            <div className="relative flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#00BFFF] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform pulse-cta">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <div className="glass-card-dark px-4 py-2 text-white font-semibold">Kilimani</div>
            </div>
          </Link>
        </div>

        <div className="absolute bottom-1/4 right-1/3 transform translate-x-1/2">
          <Link href="/guest?location=machakos" className="group cta-button">
            <div className="relative flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#00D4AA] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform pulse-cta">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <div className="glass-card-dark px-4 py-2 text-white font-semibold">Machakos</div>
            </div>
          </Link>
        </div>
      </div>

      {/* Location Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="p-6 bg-white/5 rounded-lg border border-white/10">
          <h4 className="text-xl font-bold text-white mb-2">Kilimani</h4>
          <p className="text-white/70 text-sm mb-3">Prime urban location in Nairobi's upscale neighborhood</p>
          <ul className="text-white/60 text-sm space-y-1">
            <li>• 15 min from CBD</li>
            <li>• Near shopping centers</li>
            <li>• Premium restaurants nearby</li>
          </ul>
        </div>

        <div className="p-6 bg-white/5 rounded-lg border border-white/10">
          <h4 className="text-xl font-bold text-white mb-2">Machakos</h4>
          <p className="text-white/70 text-sm mb-3">Serene countryside retreat with modern amenities</p>
          <ul className="text-white/60 text-sm space-y-1">
            <li>• 1 hour from Nairobi</li>
            <li>• Peaceful environment</li>
            <li>• Nature walks & activities</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
