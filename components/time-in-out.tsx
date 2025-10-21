"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Clock, LogOut, LogIn } from "lucide-react"
import {
  getEmployees,
  timeIn,
  timeOut,
  calculateTimeInStatus,
  calculateTimeOutStatus,
  hasTimeInToday,
} from "@/lib/attendance"
import type { Employee } from "@/lib/attendance"

export function TimeInOut() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [searchInput, setSearchInput] = useState("")
  const [isClocked, setIsClocked] = useState(false)
  const [currentTime, setCurrentTime] = useState<string>("")
  const [currentStatus, setCurrentStatus] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  // Load employees on mount
  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const data = await getEmployees()
        setEmployees(data)
      } catch (error) {
        console.error("Error fetching employees:", error)
        setMessage({ type: "error", text: "Failed to load employees" })
      }
    }
    loadEmployees()
  }, [])

  const isTimeInAvailable = () => {
    const now = new Date()
    const hour = now.getHours()
    const minute = now.getMinutes()
    const timeInMinutes = hour * 60 + minute
    const startTime = 10 * 60 // 10:00 AM
    const absentLimit = 12 * 60 // 12:00 PM
    // Time In available between 10:00 AM and 11:59 AM
    return timeInMinutes >= startTime && timeInMinutes < absentLimit
  }

  const isTimeOutAvailable = () => {
    const now = new Date()
    const hour = now.getHours()
    const minute = now.getMinutes()
    const timeOutMinutes = hour * 60 + minute
    const endTime = 20 * 60 // 8:00 PM
    // Time Out available at/after 8:00 PM
    return timeOutMinutes >= endTime
  }

  // Update time and status every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }))
      if (isClocked) {
        const timeOutStatus = calculateTimeOutStatus(now)
        setCurrentStatus(timeOutStatus)
      } else {
        const timeInStatus = calculateTimeInStatus(now)
        setCurrentStatus(timeInStatus)
      }
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [isClocked])

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.Full_Name.toLowerCase().includes(searchInput.toLowerCase()) ||
      emp.Employee_Nickname.toLowerCase().includes(searchInput.toLowerCase()),
  )

  const handleSelectEmployee = async (employee: Employee) => {
    setSelectedEmployee(employee)
    setSearchInput("")
    const alreadyClocked = await hasTimeInToday(employee.id)
    setIsClocked(alreadyClocked)
  }

  const handleTimeIn = async () => {
    if (!selectedEmployee) return
    setLoading(true)
    try {
      const record = await timeIn(selectedEmployee)
      setIsClocked(true)
      setMessage({ type: "success", text: `${selectedEmployee.Full_Name} clocked in - ${record.status}` })
      setTimeout(() => setMessage(null), 3000)
    } catch (error) {
      console.error("Error clocking in:", error)
      setMessage({ type: "error", text: "Error clocking in. Check console for details." })
    } finally {
      setLoading(false)
    }
  }

  const handleTimeOut = async () => {
    if (!selectedEmployee) return
    setLoading(true)
    try {
      await timeOut(selectedEmployee.id)
      setIsClocked(false)
      setMessage({
        type: "success",
        text: `${selectedEmployee.Full_Name} clocked out - ${calculateTimeOutStatus(new Date())}`,
      })
      setTimeout(() => setMessage(null), 3000)
    } catch (error) {
      console.error("Error clocking out:", error)
      setMessage({ type: "error", text: "Error clocking out. Check console for details." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-background">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Clock className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Molave Street</h1>
          </div>
          <p className="text-muted-foreground text-sm">Barbers Attendance</p>
        </div>

        {/* Main Card */}
        <Card className="p-8 shadow-lg border border-border">
          {/* Current Time Display */}
          <div className="text-center mb-8">
            <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wide">Current Time</p>
            <p className="text-5xl font-mono font-bold text-primary">{currentTime}</p>
          </div>

          {/* Employee Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">Select Employee</label>
            <div className="relative">
              <Input
                type="text"
                placeholder="Search by name or nickname..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full"
              />
              {searchInput && filteredEmployees.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-md shadow-md z-10">
                  {filteredEmployees.map((emp) => (
                    <button
                      key={emp.id}
                      onClick={() => handleSelectEmployee(emp)}
                      className="w-full text-left px-4 py-2 hover:bg-muted transition-colors border-b border-border last:border-b-0"
                    >
                      <p className="font-medium text-foreground text-sm">{emp.Full_Name}</p>
                      <p className="text-xs text-muted-foreground">{emp.Employee_Nickname}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Selected Employee Display */}
          {selectedEmployee && (
            <div className="bg-muted p-4 rounded-lg mb-6 border border-border">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Selected</p>
              <p className="text-lg font-semibold text-foreground">{selectedEmployee.Full_Name}</p>
              <p className="text-xs text-muted-foreground">{selectedEmployee.Employee_Nickname}</p>
            </div>
          )}

          {/* Time In/Out Buttons */}
          <div className="flex gap-3 mb-6">
            <Button
              onClick={handleTimeIn}
              disabled={!selectedEmployee || isClocked || loading || !isTimeInAvailable()}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white disabled:opacity-50"
            >
              <LogIn className="w-4 h-4 mr-2" />
              {loading ? "..." : "Time In"}
            </Button>
            <Button
              onClick={handleTimeOut}
              disabled={!selectedEmployee || !isClocked || loading || !isTimeOutAvailable()}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white disabled:opacity-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              {loading ? "..." : "Time Out"}
            </Button>
          </div>

          {/* Status Indicator */}
          {selectedEmployee && (
            <div className="text-center p-3 bg-muted rounded-lg border border-border">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Status</p>
              <p
                className={`text-lg font-semibold ${
                  currentStatus === "Not Available"
                    ? "text-gray-600"
                    : currentStatus === "On Time"
                      ? "text-green-600"
                      : currentStatus === "Completed"
                        ? "text-green-600"
                        : "text-red-600"
                }`}
              >
                {currentStatus}
              </p>
            </div>
          )}

          {/* Message Display */}
          {message && (
            <div
              className={`mt-4 p-3 rounded-lg text-sm text-center ${
                message.type === "success"
                  ? "bg-green-100 text-green-800 border border-green-300"
                  : "bg-red-100 text-red-800 border border-red-300"
              }`}
            >
              {message.text}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
