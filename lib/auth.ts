// Authentication utilities with JWT
import type { User, AuthToken } from "./types"
import { db } from "./db"

const JWT_SECRET = "task-manager-secret-key" // In production, use environment variable

interface JWTPayload {
  id: string
  email: string
  role: string
  iat: number
  exp: number
}

// Simple JWT implementation (for demo purposes)
export function generateJWT(user: User): string {
  const payload: JWTPayload = {
    id: user.id,
    email: user.email,
    role: user.role,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60, // 7 days
  }

  // Simple base64 encoding (for demo - use proper JWT library in production)
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64")
  const body = Buffer.from(JSON.stringify(payload)).toString("base64")
  const signature = Buffer.from(JWT_SECRET).toString("base64")

  return `${header}.${body}.${signature}`
}

export function verifyJWT(token: string): JWTPayload | null {
  try {
    const parts = token.split(".")
    if (parts.length !== 3) return null

    const body = JSON.parse(Buffer.from(parts[1], "base64").toString())

    if (body.exp < Math.floor(Date.now() / 1000)) {
      return null // Token expired
    }

    return body
  } catch {
    return null
  }
}

export async function login(email: string, password: string): Promise<AuthToken | null> {
  // Mock authentication - in production, hash and compare passwords
  const user = db.getUserByEmail(email)

  if (!user) {
    return null
  }

  // Mock password validation
  if (password.length < 6) {
    return null
  }

  const token = generateJWT(user)

  return {
    user,
    token,
    expiresIn: 7 * 24 * 60 * 60, // 7 days
  }
}

export async function signup(email: string, password: string, name: string): Promise<AuthToken | null> {
  // Check if user already exists
  if (db.getUserByEmail(email)) {
    return null
  }

  if (password.length < 6) {
    return null
  }

  // Create new user
  const userId = `user-${Date.now()}`
  const newUser: User = {
    id: userId,
    email,
    name,
    role: "client", // Default role
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  db.createUser(newUser)
  const token = generateJWT(newUser)

  return {
    user: newUser,
    token,
    expiresIn: 7 * 24 * 60 * 60,
  }
}

export function getCurrentUser(token: string): User | null {
  const payload = verifyJWT(token)
  if (!payload) return null

  const user = db.getUser(payload.id)
  return user || null
}
