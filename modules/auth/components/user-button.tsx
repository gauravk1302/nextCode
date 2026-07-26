"use client";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Inter } from "next/font/google";
import { LogOut, User } from "lucide-react";
import LogoutButton from "./logout-button";
import { useCurrentUser } from "../hooks/use-current-user";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"] });

const UserButton = () => {
  const user = useCurrentUser();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="outline-none focus-visible:ring-2 focus-visible:ring-[#30AF5B] focus-visible:ring-offset-2 rounded-full">
        <div
          className={cn(
            "relative rounded-full ring-1 ring-transparent hover:ring-[#30AF5B]/50 transition-all duration-200"
          )}
        >
          <Avatar className="h-9 w-9">
            <AvatarImage src={user?.image ?? undefined} alt={user?.name ?? "User"} />
            <AvatarFallback
              className="font-semibold text-sm"
              style={{ backgroundColor: "#30AF5B20", color: "#30AF5B" }}
            >
              {user?.name ? (
                user.name.charAt(0).toUpperCase()
              ) : (
                <User size={18} strokeWidth={1.75} />
              )}
            </AvatarFallback>
          </Avatar>
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        side="bottom"
        sideOffset={8}
        className={`${inter.className} w-56 rounded-xl p-1.5`}
      >
        <DropdownMenuItem className="px-2.5 py-2 text-sm text-gray-600 dark:text-zinc-300 truncate cursor-default focus:bg-transparent">
          {user?.email}
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <LogoutButton>
          <DropdownMenuItem className="rounded-lg px-2.5 py-2 text-sm text-red-500 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-500/10 cursor-pointer">
            <LogOut size={16} strokeWidth={1.75} className="mr-2" />
            Log out
          </DropdownMenuItem>
        </LogoutButton>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserButton;