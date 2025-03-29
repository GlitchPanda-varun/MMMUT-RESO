"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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

export function NoticeDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    status: "",
    messages: [""],
    whatsappLink: "",
    fileUrl: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Get user from localStorage
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?._id) {
        toast.error("User not found. Please login again.");
        return;
      }

      const response = await fetch(
        "https://erp-back.vercel.app/api/induction-notice/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            postedBy: user._id, // Add the user ID to the request body
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success("Notice created successfully");
        setIsOpen(false);
        setFormData({
          title: "",
          subject: "",
          status: "",
          messages: [""],
          whatsappLink: "",
          fileUrl: "",
        });
      } else {
        toast.error(data.message || "Failed to create notice");
      }
    } catch (error) {
      console.error("Error creating notice:", error);
      toast.error("Error creating notice");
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
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Add Notice</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Notice</DialogTitle>
          <DialogDescription>
            Create a new notice for induction process. Fill in all the required
            fields.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium">
              Title
            </label>
            <Input
              id="title"
              placeholder="Enter notice title"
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
              placeholder="Enter notice subject"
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

          <DialogFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Creating..." : "Create Notice"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
