import { MetricCard } from "@/components/admin/metric-card"
import { RevenueChart } from "@/components/admin/revenue-chart"
import { GuestFlowMap } from "@/components/admin/guest-flow-map"
import { PerformanceGauge } from "@/components/admin/performance-gauge"
import { MpesaLog } from "@/components/admin/mpesa-log"
import { DollarSign, Users, Calendar, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function AdminDashboard() {
  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "#1A1A1D" }}>
      {/* Aura Spots Background */}
      <div
        className="absolute top-40 right-40 w-[500px] h-[500px] rounded-full aura-spot"
        style={{ background: "#00BFFF" }}
      />
      <div
        className="absolute bottom-20 left-40 w-[400px] h-[400px] rounded-full aura-spot"
        style={{ background: "#00BFFF" }}
      />

      {/* Header */}
      <header className="glass-card-dark mx-6 mt-6 p-6 relative z-10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Admin Command Center</h1>
            <p className="text-white/60">Real-time property management overview</p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/admin/inventory" className="text-[#00BFFF] hover:underline cta-button">
              Inventory & Status
            </Link>
            <Link href="/" className="text-[#00D4AA] hover:underline cta-button">
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 relative z-10">
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <MetricCard title="Total Revenue" value="KSh 4.2M" change="+23%" icon={DollarSign} trend="up" />
          <MetricCard title="Active Guests" value="42" change="+12%" icon={Users} trend="up" />
          <MetricCard title="Bookings This Month" value="156" change="+8%" icon={Calendar} trend="up" />
          <MetricCard title="Airbnb Savings" value="KSh 630K" change="+15%" icon={TrendingUp} trend="up" />
        </div>

        {/* Charts and Visualizations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <div className="glass-card-dark p-6">
              <h2 className="text-xl font-bold text-white mb-4">Revenue & Savings Analysis</h2>
              <RevenueChart />
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card-dark p-6">
              <h2 className="text-lg font-bold text-white mb-4">Cleaning Performance</h2>
              <PerformanceGauge value={94} />
            </div>

            <div className="glass-card-dark p-6">
              <h2 className="text-lg font-bold text-white mb-4">Guest Origins</h2>
              <GuestFlowMap />
            </div>
          </div>
        </div>

        {/* M-Pesa Reconciliation Log */}
        <div className="glass-card-dark p-6">
          <h2 className="text-xl font-bold text-white mb-4">M-Pesa Transaction Reconciliation</h2>
          <MpesaLog />
        </div>
      </main>
    </div>
  )
}
