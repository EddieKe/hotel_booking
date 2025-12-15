"use client"

import Link from "next/link"
import { ImmersiveGallery } from "@/components/guest/immersive-gallery"
import { PricingCalendar } from "@/components/guest/pricing-calendar"
import { PropertyGuide } from "@/components/guest/property-guide"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useState } from "react"
import { BookingFlowModal } from "@/components/guest/booking-flow-modal"

export default function RoomDetailPage({ params }: { params: { id: string } }) {
  const [showBookingFlow, setShowBookingFlow] = useState(false)
  const [selectedDates, setSelectedDates] = useState({ checkIn: "", checkOut: "", nights: 0, total: 0 })

  const roomImages = [
    "/luxury-hotel-room-main-view.jpg",
    "/hotel-room-bedroom-detail.jpg",
    "/hotel-bathroom.png",
    "/hotel-room-balcony-view.jpg",
    "/hotel-room-living-area.png",
    "/hotel-room-amenities.png",
  ]

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "#F0F4F8" }}>
      <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-[#00BFFF] aura-spot-light" />

      {/* Header */}
      <header className="glass-card-light border-b border-[#1A1A1D]/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/guest" className="inline-flex items-center gap-2 text-[#00BFFF] hover:underline">
            <ArrowLeft className="h-4 w-4" />
            Back to Rooms
          </Link>
        </div>
      </header>

      {/* Immersive Gallery */}
      <ImmersiveGallery images={roomImages} />

      {/* Room Details */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-card-light p-8">
              <h1 className="text-4xl font-thin text-[#1A1A1D] mb-4 text-glow">
                Deluxe <span className="font-bold">Ocean View Suite</span>
              </h1>
              <p className="text-lg text-[#1A1A1D]/70 leading-relaxed">
                Experience luxury living with stunning ocean views, modern amenities, and exceptional comfort. This
                spacious suite features floor-to-ceiling windows, premium furnishings, and a private balcony overlooking
                the pristine coastline.
              </p>
            </div>

            {/* Pricing Calendar */}
            <div className="glass-card-light p-8">
              <h2 className="text-2xl font-bold text-[#1A1A1D] mb-6">Intelligent Pricing Calendar</h2>
              <PricingCalendar onDateSelect={setSelectedDates} />
            </div>

            {/* Property Guide */}
            <div className="glass-card-light p-8">
              <h2 className="text-2xl font-bold text-[#1A1A1D] mb-6">Interactive Property Guide</h2>
              <PropertyGuide />
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-card-light p-6 sticky top-24">
              <div className="mb-6">
                <p className="text-sm text-[#1A1A1D]/60 mb-1">Starting from</p>
                <p className="text-4xl font-bold text-[#1A1A1D]">
                  KSh {selectedDates.total > 0 ? selectedDates.total.toLocaleString() : "12,500"}
                  <span className="text-lg">/night</span>
                </p>
              </div>

              {selectedDates.checkIn && selectedDates.checkOut && (
                <div className="mb-4 p-4 rounded-lg bg-[#00BFFF]/10 border border-[#00BFFF]/20">
                  <p className="text-sm text-[#1A1A1D]/70">
                    {selectedDates.checkIn} → {selectedDates.checkOut}
                  </p>
                  <p className="text-lg font-bold text-[#1A1A1D] mt-1">
                    {selectedDates.nights} nights • KSh {(selectedDates.total * selectedDates.nights).toLocaleString()}
                  </p>
                </div>
              )}

              <Button
                className="w-full text-white mb-4 pulse-cta"
                size="lg"
                style={{ background: "#00BFFF" }}
                onClick={() => setShowBookingFlow(true)}
              >
                Book Now
              </Button>

              <div className="space-y-3 text-sm text-[#1A1A1D]/70">
                <div className="flex justify-between">
                  <span>Cleaning fee</span>
                  <span>KSh 1,500</span>
                </div>
                <div className="flex justify-between">
                  <span>Service fee</span>
                  <span>KSh 0</span>
                </div>
                <div className="border-t border-[#1A1A1D]/10 pt-3 flex justify-between font-bold text-[#1A1A1D]">
                  <span>Total</span>
                  <span>
                    KSh{" "}
                    {selectedDates.total > 0
                      ? (selectedDates.total * selectedDates.nights + 1500).toLocaleString()
                      : "14,000"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BookingFlowModal
        isOpen={showBookingFlow}
        onClose={() => setShowBookingFlow(false)}
        bookingDetails={selectedDates}
      />
    </div>
  )
}
