"use client"

import { useEffect, useState } from "react"
import type { Notification } from "@/lib/types"
import { getNotifications, getUnreadNotificationCount } from "@/app/actions"
import { formatDateTime } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

interface NotificationsPanelProps {
  userId: string
}

export default function NotificationsPanel({ userId }: NotificationsPanelProps) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [showPanel, setShowPanel] = useState(false)

  useEffect(() => {
    const loadNotifications = async () => {
      const data = await getNotifications(userId)
      setNotifications(data)

      const unread = await getUnreadNotificationCount(userId)
      setUnreadCount(unread)
    }

    loadNotifications()

    // Refresh every 30 seconds
    const interval = setInterval(loadNotifications, 30000)
    return () => clearInterval(interval)
  }, [userId])

  const typeIcons: Record<string, string> = {
    "task-assigned": "📌",
    "task-updated": "✏️",
    comment: "💬",
    "project-update": "📊",
    "deadline-alert": "⏰",
  }

  return (
    <div className="relative">
      <Button variant="outline" size="sm" onClick={() => setShowPanel(!showPanel)} className="relative">
        🔔
        {unreadCount > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs"
          >
            {unreadCount}
          </Badge>
        )}
      </Button>

      {showPanel && (
        <Card className="absolute right-0 top-10 w-80 shadow-lg z-50">
          <CardHeader>
            <CardTitle className="text-base flex justify-between items-center">
              Notifications
              {unreadCount > 0 && <Badge variant="secondary">{unreadCount} new</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {notifications.length === 0 ? (
              <p className="text-sm text-muted-foreground">No notifications</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {notifications.slice(0, 10).map((notification) => (
                  <Link key={notification.id} href={`/tasks/${notification.relatedId}`}>
                    <div
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        notification.read ? "bg-muted/30 hover:bg-muted/50" : "bg-blue-50 hover:bg-blue-100"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-lg">{typeIcons[notification.type] || "📬"}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{notification.title}</p>
                          <p className="text-xs text-muted-foreground line-clamp-2">{notification.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{formatDateTime(notification.createdAt)}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
