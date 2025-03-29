"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";

export function ViewNoticeDialog({ notice, isOpen, onClose }) {
  if (!notice) return null;

  const getStatusColor = (status) => {
    const colors = {
      PENDING: "bg-yellow-100 text-yellow-800",
      REVIEWING: "bg-blue-100 text-blue-800",
      INTERVIEW_1: "bg-purple-100 text-purple-800",
      INTERVIEW_2: "bg-indigo-100 text-indigo-800",
      ACCEPTED: "bg-green-100 text-green-800",
      REJECTED: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Notice Details</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[80vh] px-1">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">{notice.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {notice.subject}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Badge className={getStatusColor(notice.status)}>
                {notice.status.replace("_", " ")}
              </Badge>
              <span className="text-sm text-muted-foreground">
                Posted on {format(new Date(notice.createdAt), "MMM d, yyyy")}
              </span>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">Messages</h4>
              {notice.messages.map((message, index) => (
                <div key={index} className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm whitespace-pre-wrap">{message}</p>
                </div>
              ))}
            </div>

            {notice.whatsappLink && (
              <div>
                <h4 className="font-medium mb-2">WhatsApp Group</h4>
                <a
                  href={notice.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Join WhatsApp Group
                </a>
              </div>
            )}

            {notice.fileUrl && (
              <div>
                <h4 className="font-medium mb-2">Attached File</h4>
                <a
                  href={notice.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline"
                >
                  View Attachment
                </a>
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
