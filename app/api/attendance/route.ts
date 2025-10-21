import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { employee_id, employee_name, time_in } = body

    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
            } catch {
              // Handle cookie setting errors
            }
          },
        },
      },
    )

    const today = new Date().toISOString().split("T")[0]

    // Check if record exists for today
    const { data: existingRecord } = await supabase
      .from("attendance")
      .select("id")
      .eq("employee_id", employee_id)
      .eq("date", today)
      .single()

    if (existingRecord) {
      // Update existing record with time_in
      const { error } = await supabase.from("attendance").update({ time_in }).eq("id", existingRecord.id)

      if (error) throw error
    } else {
      // Create new record
      const { error } = await supabase.from("attendance").insert({
        employee_id,
        employee_name,
        time_in,
        date: today,
      })

      if (error) throw error
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error("Error recording time in:", error)
    return Response.json({ error: "Failed to record time in" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { employee_id, time_out } = body

    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
            } catch {
              // Handle cookie setting errors
            }
          },
        },
      },
    )

    const today = new Date().toISOString().split("T")[0]

    const { error } = await supabase
      .from("attendance")
      .update({ time_out })
      .eq("employee_id", employee_id)
      .eq("date", today)

    if (error) throw error

    return Response.json({ success: true })
  } catch (error) {
    console.error("Error recording time out:", error)
    return Response.json({ error: "Failed to record time out" }, { status: 500 })
  }
}
