"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X } from "lucide-react"

interface PortalLoginModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PortalLoginModal({ isOpen, onClose }: PortalLoginModalProps) {
  const router = useRouter()
  const [portalType, setPortalType] = useState<"admin" | "caretaker">("admin")
  const [password, setPassword] = useState("")

  if (!isOpen) return null

  const handleLogin = () => {
    // Simple demo authentication - in production, use proper auth
    if (password) {
      if (portalType === "admin") {
        router.push("/admin")
      } else {
        router.push("/caretaker")
      }
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative glass-card-dark p-8 max-w-md w-full">
        <button onClick={onClose} className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors">
          <X className="h-5 w-5" />
        </button>

        <h2 className="text-2xl font-bold text-white mb-6">Portal Login</h2>

        <div className="space-y-6">
          {/* Portal Type Selection */}
          <div>
            <Label className="text-white/80 mb-3 block">Select Portal</Label>
            <div className="flex gap-4">
              <button
                onClick={() => setPortalType("admin")}
                className={`flex-1 py-3 px-4 rounded-lg border transition-all ${
                  portalType === "admin"
                    ? "border-[#00BFFF] bg-[#00BFFF]/20 text-[#00BFFF]"
                    : "border-white/20 text-white/60 hover:border-white/40"
                }`}
              >
                Admin
              </button>
              <button
                onClick={() => setPortalType("caretaker")}
                className={`flex-1 py-3 px-4 rounded-lg border transition-all ${
                  portalType === "caretaker"
                    ? "border-[#00BFFF] bg-[#00BFFF]/20 text-[#00BFFF]"
                    : "border-white/20 text-white/60 hover:border-white/40"
                }`}
              >
                Caretaker
              </button>
            </div>
          </div>

          {/* Password Field */}
          <div>
            <Label htmlFor="password" className="text-white/80 mb-2 block">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>

          <Button
            onClick={handleLogin}
            className="w-full text-white"
            size="lg"
            style={{ background: "#00BFFF" }}
            disabled={!password}
          >
            Access {portalType === "admin" ? "Admin" : "Caretaker"} Portal
          </Button>
        </div>
      </div>
    </div>
  )
}
