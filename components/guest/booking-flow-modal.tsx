"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X, Upload, Loader2, CheckCircle2, Download, QrCode } from "lucide-react"
import Image from "next/image"

interface BookingFlowModalProps {
  isOpen: boolean
  onClose: () => void
  bookingDetails: {
    checkIn: string
    checkOut: string
    nights: number
    total: number
  }
}

type FlowStep = "id-verification" | "payment" | "stk-push" | "success"

export function BookingFlowModal({ isOpen, onClose, bookingDetails }: BookingFlowModalProps) {
  const [currentStep, setCurrentStep] = useState<FlowStep>("id-verification")
  const [idFile, setIdFile] = useState<File | null>(null)
  const [phoneNumber, setPhoneNumber] = useState("")

  useEffect(() => {
    if (isOpen) {
      setCurrentStep("id-verification")
      setIdFile(null)
      setPhoneNumber("")
    }
  }, [isOpen])

  if (!isOpen) return null

  const totalAmount = bookingDetails.total * bookingDetails.nights + 1500

  const handleIdUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setIdFile(e.target.files[0])
    }
  }

  const proceedToPayment = () => {
    if (idFile) {
      setCurrentStep("payment")
    }
  }

  const initiateSTKPush = () => {
    if (phoneNumber) {
      setCurrentStep("stk-push")
      // Simulate 3-second STK push delay
      setTimeout(() => {
        setCurrentStep("success")
      }, 3000)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative glass-card-light max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {currentStep !== "success" && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-[#1A1A1D]/60 hover:text-[#1A1A1D] transition-colors z-10"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        {/* ID Verification Screen */}
        {currentStep === "id-verification" && (
          <div className="p-8">
            <h2 className="text-3xl font-bold text-[#1A1A1D] mb-2">Identity Verification</h2>
            <p className="text-[#1A1A1D]/70 mb-8">
              For your security, please upload a valid ID or Passport before proceeding with payment.
            </p>

            <div className="space-y-6">
              <div>
                <Label className="text-[#1A1A1D] mb-3 block">Upload ID/Passport</Label>
                <div className="border-2 border-dashed border-[#1A1A1D]/20 rounded-lg p-8 text-center hover:border-[#00BFFF] transition-colors">
                  <input
                    type="file"
                    id="id-upload"
                    accept="image/*,.pdf"
                    onChange={handleIdUpload}
                    className="hidden"
                  />
                  <label htmlFor="id-upload" className="cursor-pointer">
                    <Upload className="h-12 w-12 mx-auto mb-3 text-[#1A1A1D]/40" />
                    {idFile ? (
                      <p className="text-[#1A1A1D] font-medium">{idFile.name}</p>
                    ) : (
                      <>
                        <p className="text-[#1A1A1D] font-medium mb-1">Click to upload</p>
                        <p className="text-sm text-[#1A1A1D]/60">Supports JPG, PNG, PDF (Max 10MB)</p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <div className="glass-card-light p-4 border-l-4 border-[#00BFFF]">
                <p className="text-sm text-[#1A1A1D]/70">
                  <strong className="text-[#1A1A1D]">Why we need this:</strong> ID verification ensures secure access to
                  the property and helps us generate your digital gate pass.
                </p>
              </div>

              <Button
                onClick={proceedToPayment}
                disabled={!idFile}
                className="w-full text-white"
                size="lg"
                style={{ background: idFile ? "#00BFFF" : "#cccccc" }}
              >
                Continue to Payment
              </Button>
            </div>
          </div>
        )}

        {/* Payment Screen */}
        {currentStep === "payment" && (
          <div className="p-8">
            <h2 className="text-3xl font-bold text-[#1A1A1D] mb-2">Payment Details</h2>
            <p className="text-[#1A1A1D]/70 mb-8">Complete your booking with secure M-Pesa payment.</p>

            <div className="space-y-6">
              {/* Booking Summary */}
              <div className="glass-card-light p-6 border border-[#1A1A1D]/10">
                <h3 className="font-bold text-[#1A1A1D] mb-4">Booking Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#1A1A1D]/70">Check-in</span>
                    <span className="text-[#1A1A1D] font-medium">{bookingDetails.checkIn || "Jan 15"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#1A1A1D]/70">Check-out</span>
                    <span className="text-[#1A1A1D] font-medium">{bookingDetails.checkOut || "Jan 18"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#1A1A1D]/70">Nights</span>
                    <span className="text-[#1A1A1D] font-medium">{bookingDetails.nights || 3}</span>
                  </div>
                  <div className="border-t border-[#1A1A1D]/10 pt-2 mt-2 flex justify-between">
                    <span className="text-[#1A1A1D] font-bold">Total Amount</span>
                    <span className="text-[#1A1A1D] font-bold text-lg">KSh {totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* M-Pesa Phone Number */}
              <div>
                <Label htmlFor="phone" className="text-[#1A1A1D] mb-2 block">
                  M-Pesa Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="254XXXXXXXXX"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="bg-white border-[#1A1A1D]/20 text-[#1A1A1D]"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setCurrentStep("id-verification")}
                  variant="outline"
                  className="flex-1 border-[#1A1A1D]/20"
                >
                  Back
                </Button>
                <Button
                  onClick={initiateSTKPush}
                  disabled={!phoneNumber}
                  className="flex-1 text-white pulse-cta"
                  size="lg"
                  style={{ background: phoneNumber ? "#00BFFF" : "#cccccc" }}
                >
                  Proceed to M-Pesa Checkout
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* STK Push Loader */}
        {currentStep === "stk-push" && (
          <div className="p-8 min-h-[500px] flex flex-col items-center justify-center text-center">
            <div className="glass-card-dark p-12 rounded-2xl">
              <Image src="/mpesa-logo.jpg" alt="M-Pesa" width={120} height={120} className="mx-auto mb-6" />
              <Loader2 className="h-16 w-16 mx-auto text-[#00BFFF] animate-spin mb-6" />
              <h3 className="text-2xl font-bold text-white mb-3">Processing Payment...</h3>
              <p className="text-white/70 max-w-md">
                Awaiting M-Pesa STK Push Confirmation...
                <br />
                Please check your phone and enter your M-Pesa PIN.
              </p>
            </div>
          </div>
        )}

        {/* Success Screen with QR Code */}
        {currentStep === "success" && (
          <div className="p-8 text-center">
            <div className="mb-6">
              <div
                className="w-20 h-20 rounded-full mx-auto flex items-center justify-center success-pulse mb-4"
                style={{ background: "#39FF14" }}
              >
                <CheckCircle2 className="h-12 w-12 text-[#1A1A1D]" />
              </div>
              <h2 className="text-3xl font-bold text-[#1A1A1D] mb-2">Transaction Verified!</h2>
              <p className="text-xl text-[#1A1A1D]/70">Welcome to Mike And Nancy BnBs</p>
            </div>

            {/* QR Code Gate Pass */}
            <div className="glass-card-light p-8 mb-6">
              <h3 className="text-xl font-bold text-[#1A1A1D] mb-4">Your Digital Gate Pass</h3>

              <div className="relative max-w-xs mx-auto mb-6">
                <div className="rotate-qr">
                  <div className="w-64 h-64 mx-auto bg-white p-4 rounded-lg shadow-2xl border-4 border-[#00BFFF]">
                    <QrCode className="w-full h-full text-[#1A1A1D]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-xs font-mono text-[#1A1A1D] mb-1">SECURE PASS</p>
                        <p className="text-xl font-bold font-mono text-[#00BFFF]">
                          MB-{Math.floor(Math.random() * 10000)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -top-2 -right-2 bg-[#39FF14] text-[#1A1A1D] px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                  VERIFIED
                </div>
              </div>

              <p className="text-sm text-[#1A1A1D]/70 mb-4">
                This QR code rotates digitally every 30 seconds for maximum security. Present it at the gate for
                automated entry.
              </p>

              <Button className="w-full text-white mb-3" size="lg" style={{ background: "#00BFFF" }}>
                <Download className="h-5 w-5 mr-2" />
                Download Gate Pass (PDF)
              </Button>

              <p className="text-xs text-[#1A1A1D]/60">A copy has been sent to your phone via SMS</p>
            </div>

            {/* Booking Details */}
            <div className="glass-card-light p-6 text-left mb-6">
              <h4 className="font-bold text-[#1A1A1D] mb-3">Booking Confirmation</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#1A1A1D]/70">Confirmation #</span>
                  <span className="text-[#1A1A1D] font-mono font-medium">MN-{Date.now().toString().slice(-6)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1A1A1D]/70">Check-in</span>
                  <span className="text-[#1A1A1D] font-medium">{bookingDetails.checkIn}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1A1A1D]/70">Check-out</span>
                  <span className="text-[#1A1A1D] font-medium">{bookingDetails.checkOut}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1A1A1D]/70">Amount Paid</span>
                  <span className="text-[#1A1A1D] font-bold">KSh {totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <Button onClick={onClose} variant="outline" className="w-full border-[#1A1A1D]/20 bg-transparent">
              Close
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
