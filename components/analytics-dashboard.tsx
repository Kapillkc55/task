"use client"

import type { Project, Task } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface AnalyticsDashboardProps {
  projects: Project[]
  tasks: Task[]
}

export default function AnalyticsDashboard({ projects, tasks }: AnalyticsDashboardProps) {
  // Calculate metrics
  const totalProjects = projects.length
  const completedProjects = projects.filter((p) => p.status === "completed").length
  const activeProjects = projects.filter((p) => p.status === "in-progress").length

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((t) => t.status === "completed").length
  const inProgressTasks = tasks.filter((t) => t.status === "in-progress").length
  const urgentTasks = tasks.filter((t) => t.priority === "urgent").length
  const overdueTasks = tasks.filter((t) => t.dueDate < new Date() && t.status !== "completed").length

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  const totalEstimatedHours = tasks.reduce((sum, t) => sum + (t.estimatedHours || 0), 0)

  // Priority breakdown
  const priorityCounts = {
    low: tasks.filter((t) => t.priority === "low").length,
    medium: tasks.filter((t) => t.priority === "medium").length,
    high: tasks.filter((t) => t.priority === "high").length,
    urgent: tasks.filter((t) => t.priority === "urgent").length,
  }

  // Status breakdown
  const statusCounts = {
    todo: tasks.filter((t) => t.status === "todo").length,
    "in-progress": tasks.filter((t) => t.status === "in-progress").length,
    "in-review": tasks.filter((t) => t.status === "in-review").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  }

  return (
    <div className="space-y-8">
      {/* Key metrics */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Key Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalProjects}</div>
              <p className="text-xs text-muted-foreground">{activeProjects} active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalTasks}</div>
              <p className="text-xs text-muted-foreground">{inProgressTasks} in progress</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completionRate}%</div>
              <p className="text-xs text-muted-foreground">
                {completedTasks}/{totalTasks} tasks
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Urgent Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{urgentTasks}</div>
              <p className="text-xs text-muted-foreground">Require attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{overdueTasks}</div>
              <p className="text-xs text-muted-foreground">Past deadline</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Priority breakdown */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Priority Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Urgent</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{priorityCounts.urgent}</div>
              <div className="w-full bg-red-200 rounded-full h-2 mt-2">
                <div
                  className="bg-red-600 h-2 rounded-full"
                  style={{ width: `${totalTasks > 0 ? (priorityCounts.urgent / totalTasks) * 100 : 0}%` }}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">High</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">{priorityCounts.high}</div>
              <div className="w-full bg-orange-200 rounded-full h-2 mt-2">
                <div
                  className="bg-orange-600 h-2 rounded-full"
                  style={{ width: `${totalTasks > 0 ? (priorityCounts.high / totalTasks) * 100 : 0}%` }}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Medium</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{priorityCounts.medium}</div>
              <div className="w-full bg-yellow-200 rounded-full h-2 mt-2">
                <div
                  className="bg-yellow-600 h-2 rounded-full"
                  style={{ width: `${totalTasks > 0 ? (priorityCounts.medium / totalTasks) * 100 : 0}%` }}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Low</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{priorityCounts.low}</div>
              <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${totalTasks > 0 ? (priorityCounts.low / totalTasks) * 100 : 0}%` }}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Status breakdown */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Status Distribution</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">{statusCounts.todo}</div>
                <Badge variant="outline">To Do</Badge>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div
                    className="bg-gray-600 h-2 rounded-full"
                    style={{ width: `${totalTasks > 0 ? (statusCounts.todo / totalTasks) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2 text-blue-600">{statusCounts["in-progress"]}</div>
                <Badge>In Progress</Badge>
                <div className="w-full bg-blue-200 rounded-full h-2 mt-3">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${totalTasks > 0 ? (statusCounts["in-progress"] / totalTasks) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2 text-purple-600">{statusCounts["in-review"]}</div>
                <Badge variant="secondary">In Review</Badge>
                <div className="w-full bg-purple-200 rounded-full h-2 mt-3">
                  <div
                    className="bg-purple-600 h-2 rounded-full"
                    style={{ width: `${totalTasks > 0 ? (statusCounts["in-review"] / totalTasks) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2 text-green-600">{statusCounts.completed}</div>
                <Badge className="bg-green-600">Completed</Badge>
                <div className="w-full bg-green-200 rounded-full h-2 mt-3">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${totalTasks > 0 ? (statusCounts.completed / totalTasks) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Estimated Hours</p>
              <p className="text-2xl font-bold">{totalEstimatedHours}h</p>
            </div>
            <div>
              <p className="text-muted-foreground">Completed Projects</p>
              <p className="text-2xl font-bold">{completedProjects}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Success Rate</p>
              <p className="text-2xl font-bold">
                {Math.round((completedProjects / Math.max(totalProjects, 1)) * 100)}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
