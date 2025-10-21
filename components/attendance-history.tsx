"use client"

import { Card } from "@/components/ui/card"

interface AttendanceRecord {
  id: string
  employee_id: string
  employee_name: string
  time_in: string | null
  time_out: string | null
  date: string
  status: "On Time" | "Late" | "Absent" | "Early Out"
}

interface AttendanceHistoryProps {
  records: AttendanceRecord[]
}

export function AttendanceHistory({ records }: AttendanceHistoryProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "On Time":
        return "text-green-600"
      case "Late":
        return "text-yellow-600"
      case "Absent":
        return "text-red-600"
      case "Early Out":
        return "text-orange-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <Card className="p-6 shadow-lg">
      <h2 className="text-lg font-semibold text-foreground mb-4">Attendance History</h2>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {records.length === 0 ? (
          <p className="text-center text-muted-foreground py-4">No records found</p>
        ) : (
          records.map((record) => (
            <div key={record.id} className="border border-border rounded-lg p-3 hover:bg-muted transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium text-foreground">{record.date}</p>
                  <p className="text-xs text-muted-foreground">{record.employee_name}</p>
                </div>
                <p className={`text-xs font-semibold ${getStatusColor(record.status)}`}>{record.status}</p>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>In: {record.time_in || "—"}</span>
                <span>Out: {record.time_out || "—"}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
