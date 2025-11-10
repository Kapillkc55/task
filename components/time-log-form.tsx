"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createTimeLog } from "@/app/actions"

interface TimeLogFormProps {
  taskId: string
  userId: string
  onSuccess?: () => void
}

export default function TimeLogForm({ taskId, userId, onSuccess }: TimeLogFormProps) {
  const [hours, setHours] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!hours) return

    setLoading(true)
    try {
      await createTimeLog(taskId, userId, Number.parseFloat(hours), description)
      setHours("")
      setDescription("")
      onSuccess?.()
    } catch (error) {
      console.error("Error logging time:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Log Time</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Hours</label>
              <Input
                type="number"
                step="0.5"
                placeholder="2.5"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <Input
                placeholder="What did you work on?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Logging..." : "Log Time"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
