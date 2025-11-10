// Core type definitions for the task management system
export type UserRole = "admin" | "developer" | "client"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface Project {
  id: string
  name: string
  description: string
  clientId: string
  leadDeveloperId: string
  status: "planning" | "in-progress" | "completed" | "on-hold"
  startDate: Date
  dueDate: Date
  budget?: number
  createdAt: Date
  updatedAt: Date
}

export interface Task {
  id: string
  projectId: string
  title: string
  description: string
  assignedTo: string
  status: "todo" | "in-progress" | "in-review" | "completed"
  priority: "low" | "medium" | "high" | "urgent"
  dueDate: Date
  estimatedHours?: number
  actualHours?: number
  attachments: Attachment[]
  createdAt: Date
  updatedAt: Date
}

export interface Attachment {
  id: string
  taskId: string
  fileName: string
  fileSize: number
  fileType: string
  url: string
  uploadedBy: string
  createdAt: Date
}

export interface Comment {
  id: string
  taskId: string
  userId: string
  content: string
  createdAt: Date
  updatedAt: Date
}

export interface Notification {
  id: string
  userId: string
  type: "task-assigned" | "task-updated" | "comment" | "project-update" | "deadline-alert"
  title: string
  message: string
  relatedId: string
  read: boolean
  createdAt: Date
}

export interface TimeLog {
  id: string
  taskId: string
  userId: string
  hours: number
  description: string
  date: Date
  createdAt: Date
}

export interface AuthToken {
  user: User
  token: string
  expiresIn: number
}
