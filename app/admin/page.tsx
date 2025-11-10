"use client"

import type React from "react"

import { useEffect, useState } from "react"
import type { User } from "@/lib/types"
import { getAllUsers, createProject } from "@/app/actions"
import Navbar from "@/components/navbar"
import ProtectedRoute from "@/components/protected-route"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [showNewProject, setShowNewProject] = useState(false)
  const [projectForm, setProjectForm] = useState({
    name: "",
    description: "",
    clientId: "",
    leadDeveloperId: "",
    dueDate: "",
    budget: "",
  })

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      const parsed = JSON.parse(userData)
      if (parsed.role !== "admin") {
        window.location.href = "/dashboard"
        return
      }
      setUser(parsed)

      getAllUsers().then((data) => {
        setUsers(data)
        setLoading(false)
      })
    }
  }, [])

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      await createProject({
        name: projectForm.name,
        description: projectForm.description,
        clientId: projectForm.clientId,
        leadDeveloperId: projectForm.leadDeveloperId,
        dueDate: projectForm.dueDate,
        budget: projectForm.budget ? Number.parseInt(projectForm.budget) : undefined,
      })

      setProjectForm({
        name: "",
        description: "",
        clientId: "",
        leadDeveloperId: "",
        dueDate: "",
        budget: "",
      })
      setShowNewProject(false)
    } catch (error) {
      console.error("Error creating project:", error)
    }
  }

  if (loading) {
    return (
      <ProtectedRoute requiredRole="admin">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute requiredRole="admin">
      <Navbar user={user} />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        {/* User Management */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">User Management</h2>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-4">Name</th>
                  <th className="text-left p-4">Email</th>
                  <th className="text-left p-4">Role</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-t hover:bg-muted/50">
                    <td className="p-4">{u.name}</td>
                    <td className="p-4">{u.email}</td>
                    <td className="p-4">
                      <Badge variant="outline">{u.role}</Badge>
                    </td>
                    <td className="p-4">
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Create Project */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Create Project</h2>
            <Button onClick={() => setShowNewProject(!showNewProject)}>
              {showNewProject ? "Cancel" : "New Project"}
            </Button>
          </div>

          {showNewProject && (
            <Card>
              <CardContent className="pt-6">
                <form onSubmit={handleCreateProject} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Project Name</label>
                      <Input
                        value={projectForm.name}
                        onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Budget</label>
                      <Input
                        type="number"
                        value={projectForm.budget}
                        onChange={(e) => setProjectForm({ ...projectForm, budget: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea
                      className="w-full border rounded-md p-2 min-h-24"
                      value={projectForm.description}
                      onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Client</label>
                      <select
                        className="w-full border rounded-md p-2"
                        value={projectForm.clientId}
                        onChange={(e) => setProjectForm({ ...projectForm, clientId: e.target.value })}
                        required
                      >
                        <option value="">Select Client</option>
                        {users
                          .filter((u) => u.role === "client")
                          .map((u) => (
                            <option key={u.id} value={u.id}>
                              {u.name}
                            </option>
                          ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Lead Developer</label>
                      <select
                        className="w-full border rounded-md p-2"
                        value={projectForm.leadDeveloperId}
                        onChange={(e) => setProjectForm({ ...projectForm, leadDeveloperId: e.target.value })}
                        required
                      >
                        <option value="">Select Developer</option>
                        {users
                          .filter((u) => u.role === "developer")
                          .map((u) => (
                            <option key={u.id} value={u.id}>
                              {u.name}
                            </option>
                          ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Due Date</label>
                      <Input
                        type="date"
                        value={projectForm.dueDate}
                        onChange={(e) => setProjectForm({ ...projectForm, dueDate: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full">
                    Create Project
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
