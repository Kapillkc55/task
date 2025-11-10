"use client"

import type { Task } from "@/lib/types"
import TaskCard from "@/components/task-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface KanbanBoardProps {
  tasks: Task[]
  onTaskUpdate?: (taskId: string, status: Task["status"]) => void
}

export default function KanbanBoard({ tasks, onTaskUpdate }: KanbanBoardProps) {
  const statuses: Array<Task["status"]> = ["todo", "in-progress", "in-review", "completed"]
  const statusLabels: Record<Task["status"], string> = {
    todo: "To Do",
    "in-progress": "In Progress",
    "in-review": "In Review",
    completed: "Completed",
  }

  const statusColors: Record<Task["status"], string> = {
    todo: "bg-gray-100",
    "in-progress": "bg-blue-100",
    "in-review": "bg-purple-100",
    completed: "bg-green-100",
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statuses.map((status) => {
        const statusTasks = tasks.filter((t) => t.status === status)
        const count = statusTasks.length

        return (
          <Card key={status} className={`${statusColors[status]} h-fit`}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex justify-between items-center">
                {statusLabels[status]}
                <span className="text-sm font-normal text-muted-foreground">({count})</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 min-h-96">
                {statusTasks.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground text-sm">No tasks</div>
                ) : (
                  statusTasks.map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.effectAllowed = "move"
                        e.dataTransfer.setData("taskId", task.id)
                        e.dataTransfer.setData("fromStatus", status)
                      }}
                      className="cursor-move opacity-90 hover:opacity-100 transition-opacity"
                    >
                      <TaskCard task={task} />
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
