"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import type { Project, Task, User } from "@/lib/types"
import { getTasksByProject, updateTask } from "@/app/actions"
import Navbar from "@/components/navbar"
import ProtectedRoute from "@/components/protected-route"
import KanbanBoard from "@/components/kanban-board"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ProjectKanbanPage() {
  const params = useParams()
  const projectId = params.id as string

  const [user, setUser] = useState<User | null>(null)
  const [project, setProject] = useState<Project | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }

    // Mock: load project and tasks
    getTasksByProject(projectId).then((data) => {
      setTasks(data)
      setLoading(false)
    })
  }, [projectId])

  const handleTaskUpdate = async (taskId: string, newStatus: Task["status"]) => {
    await updateTask(taskId, { status: newStatus })

    setTasks(tasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)))
  }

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
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">{project?.name || "Project"} - Kanban Board</h1>
            <p className="text-muted-foreground">Manage tasks by status</p>
          </div>
          <Link href={`/projects/${projectId}`}>
            <Button variant="outline">Back to Project</Button>
          </Link>
        </div>

        <KanbanBoard tasks={tasks} onTaskUpdate={handleTaskUpdate} />
      </div>
    </ProtectedRoute>
  )
}
