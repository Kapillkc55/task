"use client"

import type { User } from "@/lib/types"
import { Button } from "@/components/ui/button"
import NotificationsPanel from "@/components/notifications-panel"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface NavbarProps {
  user?: User
}

export default function Navbar({ user }: NavbarProps) {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    localStorage.removeItem("user")
    router.push("/")
  }

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="font-bold text-lg">
            TaskManager
          </Link>
          <div className="hidden md:flex gap-4">
            <Link href="/dashboard" className="text-sm hover:text-foreground/70">
              Dashboard
            </Link>
            <Link href="/projects" className="text-sm hover:text-foreground/70">
              Projects
            </Link>
            <Link href="/tasks" className="text-sm hover:text-foreground/70">
              My Tasks
            </Link>
            {user?.role === "admin" && (
              <Link href="/admin" className="text-sm hover:text-foreground/70">
                Admin
              </Link>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <>
              <NotificationsPanel userId={user.id} />
              <div className="text-sm text-muted-foreground">
                {user.name} <span className="text-xs">({user.role})</span>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
