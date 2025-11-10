import { type NextRequest, NextResponse } from "next/server"
import { login, signup } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, email, password, name } = body

    if (action === "login") {
      const result = await login(email, password)

      if (!result) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
      }

      return NextResponse.json(result)
    }

    if (action === "signup") {
      const result = await signup(email, password, name)

      if (!result) {
        return NextResponse.json({ error: "Signup failed" }, { status: 400 })
      }

      return NextResponse.json(result)
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
