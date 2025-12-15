"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Shield, TrendingDown, Headphones, MapPin } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { PortalLoginModal } from "@/components/portal-login-modal"
import { LocationMap } from "@/components/location-map"
import { TestimonialCard } from "@/components/testimonial-card"

export default function HomePage() {
  const [showPortalLogin, setShowPortalLogin] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const KineticText = ({ text }: { text: string }) => {
    return (
      <span className="kinetic-text">
        {text.split("").map((char, i) => (
          <span key={i}>{char === " " ? "\u00A0" : char}</span>
        ))}
      </span>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "#1A1A1D" }}>
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-[#00BFFF] aura-spot" />
      <div className="absolute bottom-40 right-20 w-[500px] h-[500px] rounded-full bg-[#00D4AA] aura-spot" />

      <nav className="fixed top-0 left-0 right-0 z-50 glass-card-dark border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-xl sm:text-2xl font-bold text-white truncate">Mike And Nancy BnBs</h1>
            <button
              onClick={() => setShowPortalLogin(true)}
              className="text-[#00BFFF] hover:text-[#00D4AA] transition-colors text-sm font-medium flex items-center gap-2 cta-button"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span className="hidden sm:inline">Portal Login</span>
            </button>
          </div>
        </div>
      </nav>

      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0 parallax-layer" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
          <Image
            src="/luxury-hotel-resort-sunset-aerial-view.jpg"
            alt="Luxury Resort"
            fill
            className="object-cover opacity-30"
          />
        </div>
        <div className="absolute inset-0 z-0 parallax-layer" style={{ transform: `translateY(${scrollY * 0.3}px)` }}>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1A1A1D]/50 to-[#1A1A1D]" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-thin text-white mb-6 text-glow">
            <KineticText text="Experience Luxury" />
            <br />
            <span className="font-bold">
              <KineticText text="Redefined" />
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-white/80 mb-12 leading-relaxed max-w-2xl mx-auto text-pretty">
            Welcome to Mike And Nancy BnBs. Where premium accommodation meets cutting-edge security and seamless M-Pesa
            checkout. Your perfect stay awaits.
          </p>

          <Link href="/guest">
            <Button
              size="lg"
              className="text-white text-lg px-12 py-6 h-auto pulse-cta cta-button"
              style={{ background: "#00BFFF" }}
            >
              Book Your Luxury Stay Now
            </Button>
          </Link>
        </div>
      </section>

      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl sm:text-4xl font-thin text-white text-center mb-4">
            <KineticText text="Why Choose" />{" "}
            <span className="font-bold">
              <KineticText text="Mike And Nancy BnBs" />
            </span>
          </h3>
          <p className="text-white/70 text-center mb-16 max-w-2xl mx-auto text-pretty">
            We combine luxury accommodation with innovative technology to deliver an unparalleled guest experience.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Security Card */}
            <div className="glass-card-dark p-8 hover:scale-105 transition-transform cta-button">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ background: "rgba(0, 191, 255, 0.2)" }}
              >
                <Shield className="h-8 w-8 text-[#00BFFF]" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Bank-Grade Security</h4>
              <p className="text-white/70 leading-relaxed">
                Digital gate passes with rotating QR codes and ID verification ensure your stay is completely secure
                from check-in to check-out.
              </p>
            </div>

            {/* Savings Card */}
            <div className="glass-card-dark p-8 hover:scale-105 transition-transform cta-button">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ background: "rgba(0, 212, 170, 0.2)" }}
              >
                <TrendingDown className="h-8 w-8 text-[#00D4AA]" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Smart Pricing</h4>
              <p className="text-white/70 leading-relaxed">
                Our intelligent pricing calendar shows real-time demand scores, helping you book the best rates for your
                preferred dates.
              </p>
            </div>

            {/* Service Card */}
            <div className="glass-card-dark p-8 hover:scale-105 transition-transform cta-button">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ background: "rgba(57, 255, 20, 0.2)" }}
              >
                <Headphones className="h-8 w-8 text-[#39FF14]" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">24/7 Support</h4>
              <p className="text-white/70 leading-relaxed">
                Our dedicated team and interactive property guides ensure you have everything you need for a seamless,
                memorable stay.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <MapPin className="h-12 w-12 text-[#00BFFF] mx-auto mb-4" />
            <h3 className="text-3xl sm:text-4xl font-thin text-white mb-4">
              <KineticText text="Our Luxury" />{" "}
              <span className="font-bold">
                <KineticText text="Locations" />
              </span>
            </h3>
            <p className="text-white/70 max-w-2xl mx-auto text-pretty">
              Experience premium stays in two of Kenya's most sought-after destinations
            </p>
          </div>

          <LocationMap />
        </div>
      </section>

      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl sm:text-4xl font-thin text-white text-center mb-4">
            <KineticText text="Guest" />{" "}
            <span className="font-bold">
              <KineticText text="Experiences" />
            </span>
          </h3>
          <p className="text-white/70 text-center mb-16 max-w-2xl mx-auto text-pretty">
            Hear what our valued guests have to say about their stay
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard
              name="Sarah Kimani"
              location="Nairobi"
              rating={5}
              text="The digital check-in process was seamless, and the QR gate pass made everything so secure. The room was immaculate!"
              avatar="/diverse-woman-portrait.png"
            />
            <TestimonialCard
              name="David Mwangi"
              location="Mombasa"
              rating={5}
              text="Best BnB experience I've had in Kenya. The M-Pesa checkout was instant, and the property guide helped me find everything I needed."
              avatar="/man.jpg"
            />
            <TestimonialCard
              name="Grace Ochieng"
              location="Kisumu"
              rating={5}
              text="The attention to detail is incredible. From the smart pricing to the 24/7 support, Mike And Nancy BnBs sets a new standard."
              avatar="/woman-2.jpg"
            />
          </div>
        </div>
      </section>

      {/* Property Owners & Managers Section */}
      <section className="relative py-16 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <h4 className="text-2xl font-bold text-white mb-4">Property Owners & Managers</h4>
          <p className="text-white/60 mb-6">Access your operations dashboard and admin tools</p>
          <button
            onClick={() => setShowPortalLogin(true)}
            className="text-[#00BFFF] hover:text-[#00D4AA] transition-colors underline cta-button"
          >
            Portal Login
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-white/40 text-sm">
          <p>&copy; 2025 Mike And Nancy BnBs. All rights reserved.</p>
        </div>
      </footer>

      <PortalLoginModal isOpen={showPortalLogin} onClose={() => setShowPortalLogin(false)} />
    </div>
  )
}
