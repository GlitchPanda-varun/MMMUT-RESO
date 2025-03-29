"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export function EditNoticeDialog({ notice, isOpen, onClose, onSuccess }) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    status: "",
    messages: [""],
    whatsappLink: "",
    fileUrl: "",
  });

  useEffect(() => {
    if (notice) {
      setFormData({
        title: notice.title,
        subject: notice.subject,
        status: notice.status,
        messages: notice.messages,
        whatsappLink: notice.whatsappLink || "",
        fileUrl: notice.fileUrl || "",
      });
    }
  }, [notice]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(
        `https://erp-back.vercel.app/api/induction-notice/update/${notice._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success("Notice updated successfully");
        onSuccess();
        onClose();
      } else {
        toast.error(data.message || "Failed to update notice");
      }
    } catch (error) {
      console.error("Error updating notice:", error);
      toast.error("Error updating notice");
    } finally {
      setIsLoading(false);
    }
  };

  const handleMessageChange = (index, value) => {
    const newMessages = [...formData.messages];
    newMessages[index] = value;
    setFormData({ ...formData, messages: newMessages });
  };

  const addMessage = () => {
    setFormData({ ...formData, messages: [...formData.messages, ""] });
  };

  const removeMessage = (index) => {
    const newMessages = formData.messages.filter((_, i) => i !== index);
    setFormData({ ...formData, messages: newMessages });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Edit Notice</DialogTitle>
          <DialogDescription>
            Make changes to the notice here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto pr-4 space-y-4"
        >
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium">
              Title
            </label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="subject" className="text-sm font-medium">
              Subject
            </label>
            <Input
              id="subject"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Status</label>
            <Select
              value={formData.status}
              onValueChange={(value) =>
                setFormData({ ...formData, status: value })
              }
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="REVIEWING">Reviewing</SelectItem>
                <SelectItem value="INTERVIEW_1">Interview 1</SelectItem>
                <SelectItem value="INTERVIEW_2">Interview 2</SelectItem>
                <SelectItem value="ACCEPTED">Accepted</SelectItem>
                <SelectItem value="REJECTED">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Messages</label>
            {formData.messages.map((message, index) => (
              <div key={index} className="flex gap-2">
                <Textarea
                  placeholder={`Message ${index + 1}`}
                  value={message}
                  onChange={(e) => handleMessageChange(index, e.target.value)}
                  required
                />
                {formData.messages.length > 1 && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => removeMessage(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addMessage}
            >
              Add Message
            </Button>
          </div>

          <div className="space-y-2">
            <label htmlFor="whatsappLink" className="text-sm font-medium">
              WhatsApp Link
            </label>
            <Input
              id="whatsappLink"
              placeholder="Enter WhatsApp group link"
              value={formData.whatsappLink}
              onChange={(e) =>
                setFormData({ ...formData, whatsappLink: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="fileUrl" className="text-sm font-medium">
              File URL
            </label>
            <Input
              id="fileUrl"
              placeholder="Enter file URL (optional)"
              value={formData.fileUrl}
              onChange={(e) =>
                setFormData({ ...formData, fileUrl: e.target.value })
              }
            />
          </div>
        </form>
        <DialogFooter className="mt-4 border-t pt-4">
          <Button type="submit" disabled={isLoading} onClick={handleSubmit}>
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
