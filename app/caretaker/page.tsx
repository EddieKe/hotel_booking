"use client"

import { useState } from "react"
import { JobCard } from "@/components/caretaker/job-card"
import { RestockAlert } from "@/components/caretaker/restock-alert"
import { CheckCircle2, Home, Package, Settings } from "lucide-react"

export default function CaretakerDashboard() {
  const [activeTab, setActiveTab] = useState("jobs")

  const jobs = [
    {
      id: "1",
      type: "checkout" as const,
      room: "Deluxe Ocean View Suite",
      time: "11:00 AM",
      guest: "John Smith",
      tasks: ["Deep clean", "Laundry", "Restock amenities"],
      completed: false,
    },
    {
      id: "2",
      type: "checkin" as const,
      room: "Premium City Studio",
      time: "3:00 PM",
      guest: "Sarah Johnson",
      tasks: ["Final inspection", "Welcome setup", "Test amenities"],
      completed: false,
    },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "#1A1A1D" }}>
      {/* Aura Spots Background */}
      <div className="absolute top-20 right-20 w-96 h-96 rounded-full aura-spot" style={{ background: "#00BFFF" }} />
      <div className="absolute bottom-40 left-20 w-80 h-80 rounded-full aura-spot" style={{ background: "#00BFFF" }} />

      {/* Header */}
      <header className="glass-card-dark mx-4 mt-4 p-6 relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Caretaker Dashboard</h1>
            <p className="text-white/60 text-sm">Welcome back, Maria</p>
          </div>
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full"
            style={{ background: "rgba(57, 255, 20, 0.2)" }}
          >
            <CheckCircle2 className="h-4 w-4" style={{ color: "#39FF14" }} />
            <span className="text-sm font-medium" style={{ color: "#39FF14" }}>
              5 Jobs Complete Today
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 pb-24 relative z-10">
        {activeTab === "jobs" && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-4">Active Jobs</h2>
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}

        {activeTab === "supplies" && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-4">Inventory & Restocking</h2>
            <RestockAlert item="Cooking Gas" daysRemaining={3} percentage={25} />
            <RestockAlert item="Toilet Paper" daysRemaining={7} percentage={65} />
            <RestockAlert item="Cleaning Supplies" daysRemaining={5} percentage={45} />
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-card-dark border-t border-white/10 z-20">
        <div className="flex items-center justify-around py-4">
          <button
            onClick={() => setActiveTab("jobs")}
            className={`flex flex-col items-center gap-1 px-6 py-2 rounded-lg transition-colors ${
              activeTab === "jobs" ? "bg-[#00BFFF]/20" : ""
            }`}
          >
            <Home className="h-6 w-6" style={{ color: activeTab === "jobs" ? "#00BFFF" : "#F0F4F8" }} />
            <span className="text-xs" style={{ color: activeTab === "jobs" ? "#00BFFF" : "#F0F4F8" }}>
              Jobs
            </span>
          </button>

          <button
            onClick={() => setActiveTab("supplies")}
            className={`flex flex-col items-center gap-1 px-6 py-2 rounded-lg transition-colors ${
              activeTab === "supplies" ? "bg-[#00BFFF]/20" : ""
            }`}
          >
            <Package className="h-6 w-6" style={{ color: activeTab === "supplies" ? "#00BFFF" : "#F0F4F8" }} />
            <span className="text-xs" style={{ color: activeTab === "supplies" ? "#00BFFF" : "#F0F4F8" }}>
              Supplies
            </span>
          </button>

          <button
            onClick={() => setActiveTab("settings")}
            className={`flex flex-col items-center gap-1 px-6 py-2 rounded-lg transition-colors ${
              activeTab === "settings" ? "bg-[#00BFFF]/20" : ""
            }`}
          >
            <Settings className="h-6 w-6" style={{ color: activeTab === "settings" ? "#00BFFF" : "#F0F4F8" }} />
            <span className="text-xs" style={{ color: activeTab === "settings" ? "#00BFFF" : "#F0F4F8" }}>
              Settings
            </span>
          </button>
        </div>
      </nav>
    </div>
  )
}
