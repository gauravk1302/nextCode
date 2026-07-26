"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface NamePlaygroundDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string) => void;
  defaultTitle?: string;
}

const NamePlaygroundDialog = ({
  isOpen,
  onClose,
  onSubmit,
  defaultTitle = "Untitled Playground",
}: NamePlaygroundDialogProps) => {
  const [title, setTitle] = useState(defaultTitle);

  useEffect(() => {
    if (isOpen) setTitle(defaultTitle);
  }, [isOpen, defaultTitle]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    onSubmit(trimmed || defaultTitle);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Name your playground</DialogTitle>
            <DialogDescription>
              Give your blank playground a name to get started.
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            <Label htmlFor="playground-name">Playground name</Label>
            <Input
              id="playground-name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="My blank playground"
              autoFocus
              className="mt-2"
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Create</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NamePlaygroundDialog;