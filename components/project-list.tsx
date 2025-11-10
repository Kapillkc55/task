"use client"

import type { Project } from "@/lib/types"
import { formatDate, getRemainingDays } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

interface ProjectListProps {
  projects: Project[]
}

export default function ProjectList({ projects }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No projects found</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.map((project) => {
        const remainingDays = getRemainingDays(project.dueDate)
        const isOverdue = remainingDays < 0

        return (
          <Link key={project.id} href={`/projects/${project.id}`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <div className="flex justify-between items-start gap-2">
                  <CardTitle className="text-lg line-clamp-2">{project.name}</CardTitle>
                  <Badge
                    variant={
                      project.status === "completed"
                        ? "default"
                        : project.status === "on-hold"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {project.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Start Date:</span>
                    <span className="font-medium">{formatDate(project.startDate)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Due Date:</span>
                    <span className={`font-medium ${isOverdue ? "text-destructive" : ""}`}>
                      {formatDate(project.dueDate)}
                    </span>
                  </div>
                  {project.budget && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Budget:</span>
                      <span className="font-medium">${project.budget.toLocaleString()}</span>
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
      })}
    </div>
  )
}
