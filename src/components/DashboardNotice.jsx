import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ViewNoticeDialog } from "@/components/ViewNoticeDialog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Loader2,
  Bell,
  ExternalLink,
  MessageSquare,
  Calendar,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

export function DashboardNotice({ userStatus }) {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await fetch(
          `https://erp-back.vercel.app/api/induction-notice/status/${userStatus}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();
        if (data.success) {
          setNotices(data.data);
        } else {
          setError(data.message);
        }
      } catch (err) {
        setError("Failed to fetch notices");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (userStatus) {
      fetchNotices();
    }
  }, [userStatus]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[200px]">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error || !notices.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[200px] text-muted-foreground">
        <Bell className="h-8 w-8 mb-2" />
        <p>No active notices available</p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    const colors = {
      PENDING: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
      REVIEWING: "bg-blue-500/10 text-blue-500 border-blue-500/20",
      INTERVIEW_1: "bg-purple-500/10 text-purple-500 border-purple-500/20",
      INTERVIEW_2: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
      ACCEPTED: "bg-green-500/10 text-green-500 border-green-500/20",
      REJECTED: "bg-red-500/10 text-red-500 border-red-500/20",
    };
    return colors[status] || "bg-gray-500/10 text-gray-500 border-gray-500/20";
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <ScrollArea className="h-[400px] pr-4">
      <div className="space-y-4">
        {notices.map((notice, index) => (
          <Card
            key={notice._id}
            className="p-4 hover:bg-muted/50 transition-colors"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg tracking-tight">
                    {notice.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {formatDate(notice.createdAt)}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {notice.subject}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={`px-2.5 py-0.5 ${getStatusColor(notice.status)}`}
                >
                  {notice.status.replace("_", " ")}
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="relative rounded-lg bg-muted/50 p-4 text-sm leading-relaxed">
                  <MessageSquare className="absolute right-4 top-4 h-4 w-4 text-muted-foreground/50" />
                  {notice.messages[0]?.length > 150
                    ? `${notice.messages[0].slice(0, 150)}...`
                    : notice.messages[0]}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {notice.messages.length > 1 && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8"
                    onClick={() => {
                      setSelectedNotice(notice);
                      setIsViewDialogOpen(true);
                    }}
                  >
                    View Full Notice
                    <ExternalLink className="ml-2 h-3 w-3" />
                  </Button>
                )}
                {notice.whatsappLink && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8"
                    onClick={() => window.open(notice.whatsappLink, "_blank")}
                  >
                    Join WhatsApp
                    <ExternalLink className="ml-2 h-3 w-3" />
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <ViewNoticeDialog
        notice={selectedNotice}
        isOpen={isViewDialogOpen}
        onClose={() => {
          setIsViewDialogOpen(false);
          setSelectedNotice(null);
        }}
      />
    </ScrollArea>
  );
}
