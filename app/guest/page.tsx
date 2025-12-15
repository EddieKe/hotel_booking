"use client"

import Link from "next/link"
import { RoomCard } from "@/components/guest/room-card"
import { Wifi, Tv, Wind, Waves, Coffee, Car } from "lucide-react"
import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"

const rooms = [
  {
    id: "1",
    name: "Deluxe Ocean View Suite",
    image: "/modern-luxury-hotel-room-with-ocean-view.jpg",
    price: 12500,
    category: "Premium",
    location: "Kilimani",
    features: [
      { icon: Wifi, label: "High-Speed Wi-Fi" },
      { icon: Tv, label: "Smart TV" },
      { icon: Wind, label: "AC" },
      { icon: Waves, label: "Ocean View" },
    ],
  },
  {
    id: "2",
    name: "Premium City Studio",
    image: "/modern-studio-apartment-with-city-view.jpg",
    price: 8500,
    category: "Studio",
    location: "Kilimani",
    features: [
      { icon: Wifi, label: "High-Speed Wi-Fi" },
      { icon: Tv, label: "Smart TV" },
      { icon: Wind, label: "AC" },
      { icon: Coffee, label: "Kitchenette" },
    ],
  },
  {
    id: "3",
    name: "Garden Terrace Room",
    image: "/hotel-room-with-garden-terrace.jpg",
    price: 9500,
    category: "Premium",
    location: "Machakos",
    features: [
      { icon: Wifi, label: "High-Speed Wi-Fi" },
      { icon: Tv, label: "Smart TV" },
      { icon: Wind, label: "AC" },
      { icon: Car, label: "Free Parking" },
    ],
  },
  {
    id: "4",
    name: "Executive Penthouse",
    image: "/luxury-penthouse-suite-interior.jpg",
    price: 18000,
    category: "Premium",
    location: "Kilimani",
    features: [
      { icon: Wifi, label: "High-Speed Wi-Fi" },
      { icon: Tv, label: "Smart TV" },
      { icon: Wind, label: "AC" },
      { icon: Waves, label: "Panoramic View" },
    ],
  },
  {
    id: "5",
    name: "Countryside Villa",
    image: "/luxury-villa.jpg",
    price: 15000,
    category: "Premium",
    location: "Machakos",
    features: [
      { icon: Wifi, label: "High-Speed Wi-Fi" },
      { icon: Tv, label: "Smart TV" },
      { icon: Wind, label: "AC" },
      { icon: Car, label: "Free Parking" },
    ],
  },
  {
    id: "6",
    name: "Cozy Studio",
    image: "/cozy-studio.jpg",
    price: 7000,
    category: "Studio",
    location: "Machakos",
    features: [
      { icon: Wifi, label: "High-Speed Wi-Fi" },
      { icon: Tv, label: "Smart TV" },
      { icon: Wind, label: "AC" },
      { icon: Coffee, label: "Kitchenette" },
    ],
  },
]

export default function GuestRoomListing() {
  const searchParams = useSearchParams()
  const locationParam = searchParams?.get("location")

  const [selectedLocation, setSelectedLocation] = useState<string>("All Locations")
  const [selectedCategory, setSelectedCategory] = useState<string>("All Units")

  useEffect(() => {
    if (locationParam) {
      const capitalizedLocation = locationParam.charAt(0).toUpperCase() + locationParam.slice(1)
      setSelectedLocation(capitalizedLocation)
    }
  }, [locationParam])

  const KineticText = ({ text }: { text: string }) => {
    return (
      <span className="kinetic-text">
        {text.split("").map((char, i) => (
          <span key={i}>{char === " " ? "\u00A0" : char}</span>
        ))}
      </span>
    )
  }

  const locations = ["All Locations", "Kilimani", "Machakos"]
  const categories = ["All Units", "Premium", "Studio"]

  const filteredRooms = rooms.filter((room) => {
    const matchesLocation = selectedLocation === "All Locations" || room.location === selectedLocation
    const matchesCategory = selectedCategory === "All Units" || room.category === selectedCategory
    return matchesLocation && matchesCategory
  })

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "#F0F4F8" }}>
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-[#00BFFF] aura-spot-light" />
      <div className="absolute bottom-40 right-20 w-[500px] h-[500px] rounded-full bg-[#00D4AA] aura-spot-light" />

      <header className="glass-card-light border-b border-[#1A1A1D]/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1A1A1D]">Mike And Nancy BnBs</h1>
            <Link href="/" className="text-[#00BFFF] hover:underline cta-button">
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-thin text-[#1A1A1D] mb-2">
            <KineticText text="Luxury Stays" />{" "}
            <span className="font-bold">
              <KineticText text="Available" />
            </span>
          </h2>
          <p className="text-[#1A1A1D]/70">Find your perfect accommodation</p>
        </div>

        <div className="glass-card-light p-2 inline-flex flex-col sm:flex-row gap-2 mb-8">
          {/* Location Filter */}
          <div className="flex gap-2">
            {locations.map((location) => (
              <button
                key={location}
                onClick={() => setSelectedLocation(location)}
                className={`px-4 py-3 rounded-lg font-medium transition-all cta-button ${
                  selectedLocation === location
                    ? "bg-[#00BFFF] text-white shadow-lg"
                    : "text-[#1A1A1D]/70 hover:text-[#1A1A1D] hover:bg-white/50"
                }`}
              >
                {location}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px bg-[#1A1A1D]/10" />

          {/* Category Filter */}
          <div className="flex gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-3 rounded-lg font-medium transition-all cta-button ${
                  selectedCategory === category
                    ? "bg-[#00D4AA] text-white shadow-lg"
                    : "text-[#1A1A1D]/70 hover:text-[#1A1A1D] hover:bg-white/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#1A1A1D]/60 text-lg">No rooms match your filters. Try adjusting your selection.</p>
          </div>
        )}
      </main>
    </div>
  )
}
