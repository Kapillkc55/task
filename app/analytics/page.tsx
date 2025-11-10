"use client"

import { useEffect, useState } from "react"
import type { Project, Task, User } from "@/lib/types"
import { getProjectsByUser, getTasksByUser } from "@/app/actions"
import Navbar from "@/components/navbar"
import ProtectedRoute from "@/components/protected-route"
import AnalyticsDashboard from "@/components/analytics-dashboard"

export default function AnalyticsPage() {
  const [user, setUser] = useState<User | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      const parsed = JSON.parse(userData)
      setUser(parsed)

      Promise.all([getProjectsByUser(parsed.id, parsed.role), getTasksByUser(parsed.id)]).then(
        ([projectsData, tasksData]) => {
          setProjects(projectsData)
          setTasks(tasksData)
          setLoading(false)
        },
      )
    }
  }, [])

  if (loading) {
    return (
      <ProtectedRoute>
        <Navbar user={user} />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <Navbar user={user} />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Analytics & Reports</h1>
          <p className="text-muted-foreground">Track project progress and team performance</p>
        </div>

        <AnalyticsDashboard projects={projects} tasks={tasks} />
      </div>
    </ProtectedRoute>
  )
}
