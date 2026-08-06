"use client";

import { Button } from "@/components/ui/button"
import { Terminal } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation";
import { useState } from "react"
import { toast } from "sonner";
import { Mogra, Oswald } from "next/font/google";
import { createPlayground } from "../actions";
import NamePlaygroundDialog from "./name-playground-dialog";

// same fonts used across Header/Footer/page.tsx/DashboardSidebar — kept consistent here too
// sora -> Mogra (headings), inter -> Oswald (body)
const sora = Mogra({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const inter = Oswald({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-body" });

const AddRepo = () => {
  const [isCreating, setIsCreating] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const router = useRouter();

  const handleCreateBlank = async (title: string) => {
    if (isCreating) return;
    setIsCreating(true);
    setIsDialogOpen(false);
    try {
      const res = await createPlayground({
        title,
        template: "EMPTY",
      });

      if (!res?.id) {
        throw new Error("Playground creation failed");
      }

      toast.success("Blank playground created");
      router.push(`/playground/${res.id}`);
    } catch (error) {
      toast.error("Failed to create playground");
      console.error(error);
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <>
      <div
        onClick={() => setIsDialogOpen(true)}
        aria-disabled={isCreating}
        className={`${sora.variable} ${inter.variable} ${inter.className} group flex items-center justify-between rounded-lg border bg-muted px-6 py-6 cursor-pointer transition-all duration-300 ease-in-out hover:scale-[1.02] hover:border-[#30AF5B] hover:bg-[#30AF5B]/5 shadow-[0_2px_10px_rgba(0,0,0,0.08)] hover:shadow-[0_0_50px_rgba(48,175,91,0.4)]`}
      >
        <div className="flex items-start gap-4">
          <Button
            variant="outline"
            size="icon"
            className="bg-white transition-colors duration-300 group-hover:border-[#30AF5B] group-hover:bg-[#f5fff8] group-hover:text-[#30AF5B]"
          >
            <Terminal
              size={30}
              className="transition-transform duration-300 group-hover:scale-110"
            />
          </Button>

          <div>
            <h1 className={`${sora.className} text-xl font-bold text-[#30AF5B]`}>
              Open Blank Playground
            </h1>
            <p className="max-w-[220px] text-sm text-muted-foreground">
              {isCreating ? "Creating..." : "Start from an empty workspace"}
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <Image
            src="/blank.svg"
            alt="Open blank playground"
            width={150}
            height={150}
            className="transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      </div>

      <NamePlaygroundDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleCreateBlank}
      />
    </>
  )
}

export default AddRepo