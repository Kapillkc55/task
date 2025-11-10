"use client"

import type { Task, User } from "@/lib/types"
import { formatDate, getRemainingDays, isOverdue as isTaskOverdue } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

interface TaskCardProps {
  task: Task
  user?: User
}

export default function TaskCard({ task, user }: TaskCardProps) {
  const isOverdue = isTaskOverdue(task.dueDate)
  const remainingDays = getRemainingDays(task.dueDate)

  const priorityColors: Record<string, string> = {
    low: "bg-blue-100 text-blue-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-orange-100 text-orange-800",
    urgent: "bg-red-100 text-red-800",
  }

  const statusColors: Record<string, string> = {
    todo: "bg-gray-100 text-gray-800",
    "in-progress": "bg-blue-100 text-blue-800",
    "in-review": "bg-purple-100 text-purple-800",
    completed: "bg-green-100 text-green-800",
  }

  return (
    <Link href={`/tasks/${task.id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardHeader>
          <div className="flex justify-between items-start gap-2">
            <CardTitle className="text-base line-clamp-2">{task.title}</CardTitle>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Badge className={priorityColors[task.priority]}>{task.priority}</Badge>
            <Badge className={statusColors[task.status]}>{task.status}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground line-clamp-2">{task.description}</p>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Due:</span>
              <span className={`font-medium ${isOverdue ? "text-destructive" : ""}`}>{formatDate(task.dueDate)}</span>
            </div>

            {task.estimatedHours && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Est. Hours:</span>
                <span className="font-medium">{task.estimatedHours}h</span>
              </div>
            )}
          </div>

          {isOverdue && (
            <div className="text-xs text-destructive font-medium">{Math.abs(remainingDays)} days overdue</div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
