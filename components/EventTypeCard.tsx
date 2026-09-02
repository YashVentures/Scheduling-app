"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, Copy, ExternalLink, MoreVertical, Trash2 } from "lucide-react";

import { deleteEventType, toggleEventType } from "@/actions/event.actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";

interface EventTypeCardProps {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  duration: number;
  videoCallProvider: string;
  isActive: boolean;
  username: string;
}

export function EventTypeCard({
  id,
  title,
  slug,
  description,
  duration,
  videoCallProvider,
  isActive,
  username,
}: EventTypeCardProps) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [copied, setCopied] = useState(false);

  const bookingUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/${username}/${slug}`;

  function copyLink() {
    navigator.clipboard.writeText(bookingUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleDelete() {
    setDeleting(true);
    await deleteEventType(id);
    setDeleteOpen(false);
    setDeleting(false);
  }

  return (
    <Card className={!isActive ? "opacity-60" : undefined}>
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-3">
        <div className="space-y-1">
          <CardTitle className="text-base">{title}</CardTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="size-3.5" />
            <span>{duration} min</span>
            <span>·</span>
            <span>{videoCallProvider}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Badge variant={isActive ? "success" : "outline"}>
            {isActive ? "Active" : "Inactive"}
          </Badge>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <MoreVertical className="size-4" />
                <span className="sr-only">Options</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/${username}/${slug}`} target="_blank">
                  <ExternalLink className="mr-2 size-4" />
                  Preview
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={copyLink}>
                <Copy className="mr-2 size-4" />
                {copied ? "Copied!" : "Copy link"}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onSelect={() => setDeleteOpen(true)}
              >
                <Trash2 className="mr-2 size-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        )}

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground font-mono truncate">
            /{username}/{slug}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Active</span>
            <Switch
              checked={isActive}
              onCheckedChange={(checked) => toggleEventType(id, checked)}
            />
          </div>
        </div>
      </CardContent>

      {/* Delete confirmation dialog */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete event type?</DialogTitle>
            <DialogDescription>
              &ldquo;{title}&rdquo; will be permanently deleted. Anyone with the
              booking link will no longer be able to book.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
