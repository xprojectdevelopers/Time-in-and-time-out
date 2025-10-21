import { createBrowserClient } from "@supabase/ssr"

// Barbershop hours: 10:00 AM start, 8:00 PM end
// Late: after 11:00 AM, Absent: after 12:00 PM

export interface Employee {
  id: number
  Full_Name: string
  Employee_Nickname: string
  Barber_Expert?: string
  Date_Hired?: string
  Employee_Status?: string
}

export interface AttendanceRecord {
  id?: string
  employee_id: number
  time_in: string
  time_out?: string | null
  date: string
  status?: "On Time" | "Late" | "Absent" | "Early Out" | "Completed"
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

const supabase = createBrowserClient(supabaseUrl || "", supabaseKey || "")

export function calculateTimeInStatus(timeInDate: Date): "On Time" | "Late" | "Absent" | "Not Available" {
  const hour = timeInDate.getHours()
  const minute = timeInDate.getMinutes()
  const timeInMinutes = hour * 60 + minute

  // 10:00 AM = 600, 11:00 AM = 660, 12:00 PM = 720, 8:00 PM = 1200
  const startTime = 10 * 60 // 10:00 AM
  const lateLimit = 11 * 60 // 11:00 AM
  const absentLimit = 12 * 60 // 12:00 PM
  const endTime = 20 * 60 // 8:00 PM

  // Before 10 AM or after 8 PM - not available
  if (timeInMinutes < startTime || timeInMinutes >= endTime) {
    return "Not Available"
  } else if (timeInMinutes < lateLimit) {
    return "On Time"
  } else if (timeInMinutes < absentLimit) {
    return "Late"
  } else {
    return "Absent"
  }
}

export function calculateTimeOutStatus(timeOutDate: Date): "Not Available" | "Early Out" | "Completed" {
  const hour = timeOutDate.getHours()
  const minute = timeOutDate.getMinutes()
  const timeOutMinutes = hour * 60 + minute

  // 8:00 PM = 1200 minutes
  const endTime = 20 * 60 // 8:00 PM

  if (timeOutMinutes < endTime) {
    return "Early Out"
  } else {
    return "Completed"
  }
}

// Fetch all employees from Supabase
export async function getEmployees(): Promise<Employee[]> {
  try {
    const { data, error } = await supabase.from("Add_Employee").select("*").order("Full_Name", { ascending: true })

    if (error) {
      throw error
    }

    return data || []
  } catch (error) {
    console.error("Error fetching employees:", error)
    throw error
  }
}

export async function hasTimeInToday(employeeId: number): Promise<boolean> {
  try {
    const today = new Date().toISOString().split("T")[0]
    const { data, error } = await supabase
      .from("attendance")
      .select("id")
      .eq("employee_id", employeeId)
      .eq("date", today)
      .limit(1)

    if (error) {
      throw error
    }

    return (data?.length || 0) > 0
  } catch (error) {
    console.error("Error checking time in:", error)
    return false
  }
}

// Record time in for an employee
export async function timeIn(employee: Employee): Promise<AttendanceRecord> {
  try {
    const now = new Date()
    const status = calculateTimeInStatus(now)
    const timeInFormatted = now.toTimeString().slice(0, 5)

    const record = {
      employee_id: employee.id,
      time_in: timeInFormatted,
      date: now.toISOString().split("T")[0],
      status,
    }

    const { data, error } = await supabase.from("attendance").insert([record]).select()

    if (error) {
      throw new Error(`Failed to record time in: ${error.message}`)
    }

    return data?.[0] || record
  } catch (error) {
    console.error("Error in timeIn:", error)
    throw error
  }
}

// Record time out for an employee
export async function timeOut(employeeId: number): Promise<void> {
  try {
    const now = new Date()
    const status = calculateTimeOutStatus(now)
    const timeOutFormatted = now.toTimeString().slice(0, 5)
    const today = now.toISOString().split("T")[0]

    const { error } = await supabase
      .from("attendance")
      .update({ time_out: timeOutFormatted, status })
      .eq("employee_id", employeeId)
      .eq("date", today)
      .is("time_out", null)

    if (error) {
      throw new Error(`Failed to record time out: ${error.message}`)
    }
  } catch (error) {
    console.error("Error in timeOut:", error)
    throw error
  }
}

// Get today's attendance records
export async function getTodayAttendance(): Promise<AttendanceRecord[]> {
  const today = new Date().toISOString().split("T")[0]

  const { data, error } = await supabase
    .from("attendance")
    .select("*")
    .eq("date", today)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching attendance:", error)
    throw error
  }

  return data || []
}
