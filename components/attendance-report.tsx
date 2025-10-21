"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, Download, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

interface AttendanceRecord {
  id: string
  employee_id: string
  employee_name: string
  role: string
  time_in: string | null
  time_out: string | null
  status: "On Time" | "Late" | "Absent" | "Early Out"
  date: string
}

export function AttendanceReport() {
  const [searchInput, setSearchInput] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Mock data - replace with Supabase query
  const mockData: AttendanceRecord[] = [
    {
      id: "1",
      employee_id: "MSB-2025-0001",
      employee_name: "Lisa Manobal",
      role: "Barber",
      time_in: "10:00am",
      time_out: "8:00pm",
      status: "On Time",
      date: "12/12/2025",
    },
    {
      id: "2",
      employee_id: "MSB-2025-0001",
      employee_name: "Lisa Manobal",
      role: "Barber",
      time_in: "10:00am",
      time_out: "8:00pm",
      status: "On Time",
      date: "12/11/2025",
    },
    {
      id: "3",
      employee_id: "MSB-2025-0001",
      employee_name: "Lisa Manobal",
      role: "Barber",
      time_in: "10:00am",
      time_out: "8:00pm",
      status: "On Time",
      date: "12/10/2025",
    },
    {
      id: "4",
      employee_id: "MSB-2025-0001",
      employee_name: "Lisa Manobal",
      role: "Barber",
      time_in: null,
      time_out: null,
      status: "Absent",
      date: "12/09/2025",
    },
    {
      id: "5",
      employee_id: "MSB-2025-0001",
      employee_name: "Lisa Manobal",
      role: "Barber",
      time_in: "11:00am",
      time_out: "8:00pm",
      status: "Late",
      date: "12/08/2025",
    },
    {
      id: "6",
      employee_id: "MSB-2025-0001",
      employee_name: "Lisa Manobal",
      role: "Barber",
      time_in: "11:00am",
      time_out: "8:00pm",
      status: "Late",
      date: "12/07/2025",
    },
    {
      id: "7",
      employee_id: "MSB-2025-0001",
      employee_name: "Lisa Manobal",
      role: "Barber",
      time_in: "10:00am",
      time_out: "6:00pm",
      status: "Early Out",
      date: "12/06/2025",
    },
    {
      id: "8",
      employee_id: "MSB-2025-0001",
      employee_name: "Lisa Manobal",
      role: "Barber",
      time_in: "10:00am",
      time_out: "8:00pm",
      status: "On Time",
      date: "12/05/2025",
    },
    {
      id: "9",
      employee_id: "MSB-2025-0001",
      employee_name: "Lisa Manobal",
      role: "Barber",
      time_in: "10:00am",
      time_out: "8:00pm",
      status: "On Time",
      date: "12/04/2025",
    },
    {
      id: "10",
      employee_id: "MSB-2025-0001",
      employee_name: "Lisa Manobal",
      role: "Barber",
      time_in: "10:00am",
      time_out: "8:00pm",
      status: "On Time",
      date: "12/03/2025",
    },
    {
      id: "11",
      employee_id: "MSB-2025-0002",
      employee_name: "John Smith",
      role: "Barber",
      time_in: "9:30am",
      time_out: "8:00pm",
      status: "On Time",
      date: "12/12/2025",
    },
    {
      id: "12",
      employee_id: "MSB-2025-0003",
      employee_name: "Maria Garcia",
      role: "Barber",
      time_in: "10:15am",
      time_out: "8:00pm",
      status: "Late",
      date: "12/12/2025",
    },
  ]

  // Filter data based on search input
  const filteredData = useMemo(() => {
    return mockData.filter(
      (record) =>
        record.employee_id.toLowerCase().includes(searchInput.toLowerCase()) ||
        record.employee_name.toLowerCase().includes(searchInput.toLowerCase()),
    )
  }, [searchInput])

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "On Time":
        return "text-green-600 bg-green-50"
      case "Late":
        return "text-yellow-600 bg-yellow-50"
      case "Absent":
        return "text-red-600 bg-red-50"
      case "Early Out":
        return "text-orange-600 bg-orange-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const handleExport = () => {
    // TODO: Implement CSV export
    console.log("Exporting data...")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Attendance Report</h1>
          <p className="text-muted-foreground mt-1">Molave Street's Barbers Management System</p>
        </div>
        <div className="flex gap-2">
          <Link href="/">
            <Button variant="outline">Back to Clock In</Button>
          </Link>
          <Button onClick={handleExport} className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Search and Filter */}
      <Card className="p-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by Employee ID or Name..."
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value)
                setCurrentPage(1)
              }}
              className="pl-10"
            />
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-muted border-b border-border">
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Employee ID</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Employee Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Role</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Time In</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Time Out</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Date</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                    No records found
                  </td>
                </tr>
              ) : (
                paginatedData.map((record) => (
                  <tr key={record.id} className="border-b border-border hover:bg-muted transition-colors">
                    <td className="px-4 py-3 text-sm font-mono text-foreground">{record.employee_id}</td>
                    <td className="px-4 py-3 text-sm text-foreground">{record.employee_name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{record.role}</td>
                    <td className="px-4 py-3 text-sm text-foreground">{record.time_in || "—"}</td>
                    <td className="px-4 py-3 text-sm text-foreground">{record.time_out || "—"}</td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(record.status)}`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">{record.date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData.length)} of{" "}
            {filteredData.length} records
          </p>
          <div className="flex gap-2">
            <Button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              variant="outline"
              size="sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  className="w-8 h-8 p-0"
                >
                  {page}
                </Button>
              ))}
            </div>
            <Button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              variant="outline"
              size="sm"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
