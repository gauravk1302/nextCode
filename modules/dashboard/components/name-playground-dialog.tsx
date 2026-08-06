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
import { Mogra, Oswald } from "next/font/google";

// same fonts used across the rest of the dashboard
// sora -> Mogra (headings), inter -> Oswald (body)
const sora = Mogra({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const inter = Oswald({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-body" });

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
      <DialogContent className={`${sora.variable} ${inter.variable} ${inter.className}`}>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className={sora.className}>Name your playground</DialogTitle>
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