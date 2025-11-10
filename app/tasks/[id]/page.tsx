"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import type { Task, User } from "@/lib/types"
import Navbar from "@/components/navbar"
import ProtectedRoute from "@/components/protected-route"
import TimeLogForm from "@/components/time-log-form"
import FileUpload from "@/components/file-upload"
import AttachmentsList from "@/components/attachments-list"
import CommentsSection from "@/components/comments-section"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"

export default function TaskDetailPage() {
  const params = useParams()
  const taskId = params.id as string

  const [user, setUser] = useState<User | null>(null)
  const [task, setTask] = useState<Task | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }

    // Mock: find task by ID
    const allTasks: Task[] = []
    const foundTask = allTasks.find((t) => t.id === taskId)

    if (foundTask) {
      setTask(foundTask)
    }

    setLoading(false)
  }, [taskId, refreshKey])

  if (loading || !task) {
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
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Task header */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{task.title}</h1>
              <div className="flex gap-2 flex-wrap">
                <Badge>{task.priority}</Badge>
                <Badge variant="outline">{task.status}</Badge>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Due Date</p>
              <p className="font-medium">{formatDate(task.dueDate)}</p>
            </div>
          </div>

          <p className="text-muted-foreground mb-6">{task.description}</p>

          {/* Task stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">Estimated Hours</p>
                <p className="text-2xl font-bold">{task.estimatedHours || 0}h</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">Attachments</p>
                <p className="text-2xl font-bold">{task.attachments.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">Status</p>
                <p className="text-2xl font-bold capitalize">{task.status.replace("-", " ")}</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            {/* Time tracking */}
            <TimeLogForm taskId={taskId} userId={user?.id || ""} onSuccess={() => setRefreshKey((k) => k + 1)} />

            {/* Comments section */}
            <CommentsSection taskId={taskId} user={user || undefined} refreshKey={refreshKey} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <FileUpload taskId={taskId} userId={user?.id || ""} onSuccess={() => setRefreshKey((k) => k + 1)} />
            <AttachmentsList attachments={task.attachments} />
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
