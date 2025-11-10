"use client"

import type { Attachment } from "@/lib/types"
import { formatDateTime } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AttachmentsListProps {
  attachments: Attachment[]
  showUploader?: boolean
}

export default function AttachmentsList({ attachments, showUploader }: AttachmentsListProps) {
  if (attachments.length === 0 && !showUploader) {
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Attachments</CardTitle>
      </CardHeader>
      <CardContent>
        {attachments.length === 0 ? (
          <p className="text-sm text-muted-foreground">No attachments yet</p>
        ) : (
          <div className="space-y-2">
            {attachments.map((attachment) => (
              <div key={attachment.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{attachment.fileName}</p>
                  <p className="text-xs text-muted-foreground">
                    {(attachment.fileSize / 1024).toFixed(1)} KB • {formatDateTime(attachment.createdAt)}
                  </p>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <a href={attachment.url} download>
                    Download
                  </a>
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
