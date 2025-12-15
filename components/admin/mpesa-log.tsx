import { Shield, Clock, CheckCircle2 } from "lucide-react"

const transactions = [
  {
    id: "MPESA2025123456789",
    guest: "John Smith",
    room: "Deluxe Ocean View",
    amount: 14000,
    status: "verified" as const,
    time: "2 hours ago",
  },
  {
    id: "MPESA2025123456790",
    guest: "Sarah Johnson",
    room: "Premium City Studio",
    amount: 10000,
    status: "pending" as const,
    time: "5 hours ago",
  },
  {
    id: "MPESA2025123456791",
    guest: "Michael Brown",
    room: "Garden Terrace",
    amount: 11000,
    status: "notified" as const,
    time: "1 day ago",
  },
]

export function MpesaLog() {
  const getStatusColor = (status: string) => {
    if (status === "verified") return "#39FF14"
    if (status === "pending") return "#FFD700"
    return "#00BFFF"
  }

  const getStatusLabel = (status: string) => {
    if (status === "verified") return "Auto-Confirmed"
    if (status === "pending") return "ID Pending"
    return "Caretaker Notified"
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/10">
            <th className="text-left py-4 px-4 text-sm font-medium text-white/60">Transaction ID</th>
            <th className="text-left py-4 px-4 text-sm font-medium text-white/60">Guest</th>
            <th className="text-left py-4 px-4 text-sm font-medium text-white/60">Room</th>
            <th className="text-right py-4 px-4 text-sm font-medium text-white/60">Amount</th>
            <th className="text-center py-4 px-4 text-sm font-medium text-white/60">Status</th>
            <th className="text-center py-4 px-4 text-sm font-medium text-white/60">Security</th>
            <th className="text-right py-4 px-4 text-sm font-medium text-white/60">Time</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id} className="border-b border-white/5 hover:bg-white/5">
              <td className="py-4 px-4">
                <code className="font-mono text-sm text-white">{transaction.id}</code>
              </td>
              <td className="py-4 px-4 text-sm text-white">{transaction.guest}</td>
              <td className="py-4 px-4 text-sm text-white/80">{transaction.room}</td>
              <td className="py-4 px-4 text-right text-sm font-bold text-white">
                KSh {transaction.amount.toLocaleString()}
              </td>
              <td className="py-4 px-4 text-center">
                <span
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold"
                  style={{
                    background: `${getStatusColor(transaction.status)}20`,
                    color: getStatusColor(transaction.status),
                  }}
                >
                  {transaction.status === "verified" && <CheckCircle2 className="h-3 w-3" />}
                  {transaction.status === "pending" && <Clock className="h-3 w-3" />}
                  {getStatusLabel(transaction.status)}
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                {transaction.status === "verified" && (
                  <Shield className="h-5 w-5 mx-auto" style={{ color: "#39FF14" }} />
                )}
              </td>
              <td className="py-4 px-4 text-right text-sm text-white/60">{transaction.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
