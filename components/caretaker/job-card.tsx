"use client"

import { useState } from "react"
import { CheckCircle2, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Job {
  id: string
  type: "checkin" | "checkout"
  room: string
  time: string
  guest: string
  tasks: string[]
  completed: boolean
}

export function JobCard({ job }: { job: Job }) {
  const [completed, setCompleted] = useState(job.completed)

  return (
    <div
      className="glass-card-dark p-6 space-y-4"
      style={{
        borderLeft: `4px solid ${job.type === "checkout" ? "#FF4444" : "#00BFFF"}`,
      }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-xs font-bold px-2 py-1 rounded"
              style={{
                background: job.type === "checkout" ? "#FF444420" : "#00BFFF20",
                color: job.type === "checkout" ? "#FF4444" : "#00BFFF",
              }}
            >
              {job.type === "checkout" ? "CHECK-OUT" : "CHECK-IN"}
            </span>
            <Clock className="h-4 w-4 text-white/60" />
            <span className="text-sm text-white/60">{job.time}</span>
          </div>

          <h3 className="text-xl font-bold text-white mb-1">{job.room}</h3>
          <p className="text-white/60 text-sm">Guest: {job.guest}</p>
        </div>
      </div>

      <div className="space-y-2">
        {job.tasks.map((task, index) => (
          <div key={index} className="flex items-center gap-2 text-sm text-white/80">
            <div className="w-2 h-2 rounded-full" style={{ background: "#00BFFF" }} />
            {task}
          </div>
        ))}
      </div>

      <Button
        onClick={() => setCompleted(true)}
        className="w-full text-white font-bold"
        size="lg"
        style={{
          background: completed ? "#39FF14" : "#00BFFF",
        }}
      >
        {completed ? (
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5" />
            Job Completed
          </span>
        ) : (
          "Tap to Confirm Completion"
        )}
      </Button>
    </div>
  )
}
