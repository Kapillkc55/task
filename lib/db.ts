// Mock database with in-memory storage
import type { User, Project, Task, Comment, Notification, TimeLog } from "./types"

class Database {
  private users: Map<string, User> = new Map()
  private projects: Map<string, Project> = new Map()
  private tasks: Map<string, Task> = new Map()
  private comments: Map<string, Comment> = new Map()
  private notifications: Map<string, Notification> = new Map()
  private timeLogs: Map<string, TimeLog> = new Map()

  constructor() {
    this.seedData()
  }

  private seedData() {
    // Admin user
    const admin: User = {
      id: "user-1",
      email: "admin@taskmanager.com",
      name: "Admin User",
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    // Developer user
    const developer: User = {
      id: "user-2",
      email: "dev@taskmanager.com",
      name: "John Developer",
      role: "developer",
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    // Client user
    const client: User = {
      id: "user-3",
      email: "client@example.com",
      name: "Client User",
      role: "client",
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    this.users.set(admin.id, admin)
    this.users.set(developer.id, developer)
    this.users.set(client.id, client)

    // Sample project
    const project: Project = {
      id: "project-1",
      name: "Website Redesign",
      description: "Complete redesign of company website",
      clientId: "user-3",
      leadDeveloperId: "user-2",
      status: "in-progress",
      startDate: new Date("2025-01-01"),
      dueDate: new Date("2025-03-31"),
      budget: 5000,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    this.projects.set(project.id, project)

    // Sample tasks
    const task1: Task = {
      id: "task-1",
      projectId: "project-1",
      title: "Design Homepage",
      description: "Create modern homepage design",
      assignedTo: "user-2",
      status: "in-progress",
      priority: "high",
      dueDate: new Date("2025-02-15"),
      estimatedHours: 40,
      attachments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const task2: Task = {
      id: "task-2",
      projectId: "project-1",
      title: "Setup Database",
      description: "Configure production database",
      assignedTo: "user-2",
      status: "todo",
      priority: "high",
      dueDate: new Date("2025-02-28"),
      estimatedHours: 20,
      attachments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    this.tasks.set(task1.id, task1)
    this.tasks.set(task2.id, task2)
  }

  // User operations
  getUser(id: string): User | undefined {
    return this.users.get(id)
  }

  getUserByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find((u) => u.email === email)
  }

  getAllUsers(): User[] {
    return Array.from(this.users.values())
  }

  createUser(user: User): User {
    this.users.set(user.id, user)
    return user
  }

  updateUser(id: string, updates: Partial<User>): User | undefined {
    const user = this.users.get(id)
    if (!user) return undefined
    const updated = { ...user, ...updates, updatedAt: new Date() }
    this.users.set(id, updated)
    return updated
  }

  // Project operations
  getProject(id: string): Project | undefined {
    return this.projects.get(id)
  }

  getAllProjects(): Project[] {
    return Array.from(this.projects.values())
  }

  getProjectsByClient(clientId: string): Project[] {
    return Array.from(this.projects.values()).filter((p) => p.clientId === clientId)
  }

  getProjectsByDeveloper(developerId: string): Project[] {
    return Array.from(this.projects.values()).filter((p) => p.leadDeveloperId === developerId)
  }

  createProject(project: Project): Project {
    this.projects.set(project.id, project)
    return project
  }

  updateProject(id: string, updates: Partial<Project>): Project | undefined {
    const project = this.projects.get(id)
    if (!project) return undefined
    const updated = { ...project, ...updates, updatedAt: new Date() }
    this.projects.set(id, updated)
    return updated
  }

  // Task operations
  getTask(id: string): Task | undefined {
    return this.tasks.get(id)
  }

  getTasksByProject(projectId: string): Task[] {
    return Array.from(this.tasks.values()).filter((t) => t.projectId === projectId)
  }

  getTasksByAssignee(userId: string): Task[] {
    return Array.from(this.tasks.values()).filter((t) => t.assignedTo === userId)
  }

  createTask(task: Task): Task {
    this.tasks.set(task.id, task)
    return task
  }

  updateTask(id: string, updates: Partial<Task>): Task | undefined {
    const task = this.tasks.get(id)
    if (!task) return undefined
    const updated = { ...task, ...updates, updatedAt: new Date() }
    this.tasks.set(id, updated)
    return updated
  }

  // Comment operations
  getCommentsByTask(taskId: string): Comment[] {
    return Array.from(this.comments.values()).filter((c) => c.taskId === taskId)
  }

  createComment(comment: Comment): Comment {
    this.comments.set(comment.id, comment)
    return comment
  }

  // Notification operations
  getNotificationsByUser(userId: string): Notification[] {
    return Array.from(this.notifications.values())
      .filter((n) => n.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  createNotification(notification: Notification): Notification {
    this.notifications.set(notification.id, notification)
    return notification
  }

  // TimeLog operations
  getTimeLogsByTask(taskId: string): TimeLog[] {
    return Array.from(this.timeLogs.values()).filter((t) => t.taskId === taskId)
  }

  createTimeLog(timeLog: TimeLog): TimeLog {
    this.timeLogs.set(timeLog.id, timeLog)
    return timeLog
  }
}

// Singleton instance
export const db = new Database()
