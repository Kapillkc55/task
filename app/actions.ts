// Server actions for project and task operations
"use server"

import { db } from "@/lib/db"
import type { Project, Task, Comment, User, Attachment, Notification } from "@/lib/types"
import { generateId } from "@/lib/utils"

// Project actions
export async function createProject(data: {
  name: string
  description: string
  clientId: string
  leadDeveloperId: string
  dueDate: string
  budget?: number
}) {
  const project: Project = {
    id: generateId("project"),
    name: data.name,
    description: data.description,
    clientId: data.clientId,
    leadDeveloperId: data.leadDeveloperId,
    status: "planning",
    startDate: new Date(),
    dueDate: new Date(data.dueDate),
    budget: data.budget,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  return db.createProject(project)
}

export async function updateProject(id: string, updates: Partial<Project>) {
  return db.updateProject(id, updates)
}

export async function getProjectsByUser(userId: string, role: string) {
  if (role === "admin") {
    return db.getAllProjects()
  } else if (role === "developer") {
    return db.getProjectsByDeveloper(userId)
  } else if (role === "client") {
    return db.getProjectsByClient(userId)
  }
  return []
}

// Task actions
export async function createTask(data: {
  projectId: string
  title: string
  description: string
  assignedTo: string
  priority: "low" | "medium" | "high" | "urgent"
  dueDate: string
  estimatedHours?: number
}) {
  const task: Task = {
    id: generateId("task"),
    projectId: data.projectId,
    title: data.title,
    description: data.description,
    assignedTo: data.assignedTo,
    status: "todo",
    priority: data.priority,
    dueDate: new Date(data.dueDate),
    estimatedHours: data.estimatedHours,
    attachments: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  return db.createTask(task)
}

export async function updateTask(id: string, updates: Partial<Task>) {
  return db.updateTask(id, updates)
}

export async function getTasksByProject(projectId: string) {
  return db.getTasksByProject(projectId)
}

export async function getTasksByUser(userId: string) {
  return db.getTasksByAssignee(userId)
}

// Comment actions
export async function addComment(taskId: string, userId: string, content: string) {
  const comment: Comment = {
    id: generateId("comment"),
    taskId,
    userId,
    content,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  db.createComment(comment)

  // Create notification for task assignee
  const task = db.getTask(taskId)
  if (task) {
    const notification: Notification = {
      id: generateId("notification"),
      userId: task.assignedTo,
      type: "comment",
      title: "New comment on your task",
      message: `${content.substring(0, 50)}...`,
      relatedId: taskId,
      read: false,
      createdAt: new Date(),
    }
    db.createNotification(notification)
  }

  return comment
}

export async function getTaskComments(taskId: string) {
  return db.getCommentsByTask(taskId)
}

// Time log and file upload actions
export async function createTimeLog(taskId: string, userId: string, hours: number, description: string) {
  const timeLog = {
    id: generateId("timeLog"),
    taskId,
    userId,
    hours,
    description,
    date: new Date(),
    createdAt: new Date(),
  }

  db.createTimeLog(timeLog)

  // Notify project manager about time log
  const task = db.getTask(taskId)
  if (task) {
    const project = db.getProject(task.projectId)
    if (project) {
      const notification: Notification = {
        id: generateId("notification"),
        userId: project.leadDeveloperId,
        type: "task-updated",
        title: "Time logged on task",
        message: `${hours}h logged on "${task.title}"`,
        relatedId: taskId,
        read: false,
        createdAt: new Date(),
      }
      db.createNotification(notification)
    }
  }

  return timeLog
}

export async function getTimeLogsByTask(taskId: string) {
  return db.getTimeLogsByTask(taskId)
}

export async function uploadFile(taskId: string, fileName: string, fileType: string, fileSize: number, userId: string) {
  const attachment: Attachment = {
    id: generateId("attachment"),
    taskId,
    fileName,
    fileSize,
    fileType,
    url: `/uploads/${generateId("file")}`,
    uploadedBy: userId,
    createdAt: new Date(),
  }

  // In a real app, save the actual file and update task
  const task = db.getTask(taskId)
  if (task) {
    task.attachments.push(attachment)
    db.updateTask(taskId, task)
  }

  return attachment
}

// Notification actions
export async function getNotifications(userId: string) {
  return db.getNotificationsByUser(userId)
}

export async function markNotificationAsRead(notificationId: string) {
  // In a real app, update notification in database
  return { id: notificationId, read: true }
}

export async function getUnreadNotificationCount(userId: string) {
  const notifications = db.getNotificationsByUser(userId)
  return notifications.filter((n) => !n.read).length
}

// User management actions
export async function getAllUsers() {
  return db.getAllUsers()
}

export async function updateUser(id: string, updates: Partial<User>) {
  return db.updateUser(id, updates)
}
