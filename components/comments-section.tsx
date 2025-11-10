"use client"

import type React from "react"

import { useState, useEffect } from "react"
import type { Comment, User } from "@/lib/types"
import { getTaskComments, addComment } from "@/app/actions"
import { formatDateTime } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface CommentsSectionProps {
  taskId: string
  user?: User
  refreshKey?: number
}

export default function CommentsSection({ taskId, user, refreshKey }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState("")
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    getTaskComments(taskId).then((data) => {
      setComments(data)
      setLoading(false)
    })
  }, [taskId, refreshKey])

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || !user) return

    setSubmitting(true)
    try {
      await addComment(taskId, user.id, newComment)
      setNewComment("")
      // Refresh comments
      const updated = await getTaskComments(taskId)
      setComments(updated)
    } catch (error) {
      console.error("Error adding comment:", error)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="text-muted-foreground">Loading comments...</div>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Comments ({comments.length})</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Comment list */}
        {comments.length > 0 && (
          <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
            {comments.map((comment) => (
              <div key={comment.id} className="p-3 border rounded-lg bg-muted/50">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm font-medium">User #{comment.userId.slice(-4)}</p>
                  <p className="text-xs text-muted-foreground">{formatDateTime(comment.createdAt)}</p>
                </div>
                <p className="text-sm text-foreground">{comment.content}</p>
              </div>
            ))}
          </div>
        )}

        {/* Add comment form */}
        <form onSubmit={handleSubmitComment} className="space-y-3 border-t pt-4">
          <textarea
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="w-full border rounded-md p-2 text-sm resize-none min-h-20"
          />
          <Button type="submit" disabled={submitting || !newComment.trim()} className="w-full">
            {submitting ? "Posting..." : "Post Comment"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
