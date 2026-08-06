"use client";

import { JSX, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Code2,
  FolderPlus,
  History,
  Home,
  LayoutDashboard,
  type LucideIcon,
  Plus,
  Settings,
  Star,
  Flame,
  Server,
} from "lucide-react";
import { Mogra, Oswald } from "next/font/google";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarGroupAction,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import Image from "next/image";

// same fonts used across Header/Footer/page.tsx — kept consistent here too
// sora -> Mogra (headings), inter -> Oswald (body)
const sora = Mogra({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const inter = Oswald({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-body" });


type LogoProps = { className?: string };

function ReactLogo({ className }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.1">
        <ellipse cx="12" cy="12" rx="10" ry="4.1" />
        <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

function VueLogo({ className }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M2 3h4.2L12 13l5.8-10H22L12 21 2 3Z" fill="currentColor" />
      <path d="M7.4 3h3L12 8.2 13.6 3h3L12 12.7 7.4 3Z" fill="#030712" />
    </svg>
  );
}

function AngularLogo({ className }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2 3 5.5l1.4 12L12 22l7.6-4.5L21 5.5 12 2Z" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M12 6.2 7.6 16.4h1.7l0.9-2.2h3.6l0.9 2.2h1.7L12 6.2Zm0 3.5 1.3 3.1h-2.6L12 9.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Next.js mark — simple monogram circle (same visual language as the other
// marks, no dependency on the official multi-tone logo asset).
function NextLogo({ className }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8.5 7.5v9M8.5 7.5 15.5 16.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M15.5 7.5v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

// React-component wrappers so these plug into the same
// `Record<string, LucideIcon>` map as Code2/Server/Flame below.
function wrap(Logo: (p: LogoProps) => JSX.Element): LucideIcon {
  const Wrapped = ({ className }: LogoProps) => <Logo className={className} />;
  Wrapped.displayName = Logo.name || "WrappedLogo";
  return Wrapped as unknown as LucideIcon;
}

// Define the interface for a single playground item, icon is now a string
interface PlaygroundData {
  id: string;
  name: string;
  icon: string; // Changed to string
  starred: boolean;
}

// Map icon names (strings) to their corresponding LucideIcon components.
// NOTE: layout.tsx's `technologyIconMap` still sends the old names
// (Zap/Lightbulb/Database/Compass/FlameIcon/Terminal) per template — kept
// the same keys here so that file didn't need to be touched, but now each
// key points to the REAL framework logo instead of a generic icon.
const lucideIconMap: Record<string, LucideIcon> = {
  Zap: wrap(ReactLogo),      // REACT
  Lightbulb: wrap(NextLogo), // NEXTJS
  Database: Server,          // EXPRESS
  Compass: wrap(VueLogo),    // VUE
  FlameIcon: Flame,          // HONO
  Terminal: wrap(AngularLogo), // ANGULAR
  Code2: Code2,               // fallback/default icon
};

export function DashboardSidebar({
  initialPlaygroundData,
}: {
  initialPlaygroundData: PlaygroundData[];
}) {
  const pathname = usePathname();
  const [starredPlaygrounds, setStarredPlaygrounds] = useState(
    initialPlaygroundData.filter((p) => p.starred),
  );
  const [recentPlaygrounds, setRecentPlaygrounds] = useState(
    initialPlaygroundData,
  );

  return (
    <Sidebar
      variant="inset"
      collapsible="icon"
      className={`${sora.variable} ${inter.variable} ${inter.className} border-1 border-r`}
    >
      <SidebarHeader>
        <div className="flex items-center gap-2 px-4 py-3 justify-center">
          <Image src={"/logo.svg"} alt="logo" height={60} width={60} />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={pathname === "/"} tooltip="Home">
                <Link href="/" className="flex items-center gap-2">
                  <Home className="h-4 w-4 shrink-0" />
                  <span>Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={pathname === "/dashboard"}
                tooltip="Dashboard"
              >
                <Link href="/dashboard" className="flex items-center gap-2">
                  <LayoutDashboard className="h-4 w-4 shrink-0" />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className={sora.className}>
            <Star className="h-4 w-4 mr-2" />
            Starred
          </SidebarGroupLabel>
          <SidebarGroupAction title="Add starred playground">
            <Plus className="h-4 w-4" />
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              {starredPlaygrounds.length === 0 &&
              recentPlaygrounds.length === 0 ? (
                <div className="text-center text-muted-foreground py-4 w-full">
                  Create your playground
                </div>
              ) : (
                starredPlaygrounds.map((playground) => {
                  const IconComponent = lucideIconMap[playground.icon] || Code2;
                  return (
                    <SidebarMenuItem key={playground.id}>
                      <SidebarMenuButton
                        isActive={pathname === `/playground/${playground.id}`}
                        tooltip={playground.name}
                      >
                        <Link
                          href={`/playground/${playground.id}`}
                          className="flex items-center gap-2"
                        >
                          <IconComponent className="h-4 w-4 shrink-0" />
                          <span>{playground.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className={sora.className}>
            <History className="h-4 w-4 mr-2" />
            Recent
          </SidebarGroupLabel>
          <SidebarGroupAction title="Create new playground">
            <FolderPlus className="h-4 w-4" />
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              {starredPlaygrounds.length === 0 && recentPlaygrounds.length === 0
                ? null
                : recentPlaygrounds.map((playground) => {
                    const IconComponent =
                      lucideIconMap[playground.icon] || Code2;
                    return (
                      <SidebarMenuItem key={playground.id}>
                        <SidebarMenuButton
                          isActive={pathname === `/playground/${playground.id}`}
                          tooltip={playground.name}
                        >
                          <Link
                            href={`/playground/${playground.id}`}
                            className="flex items-center gap-2"
                          >
                            <IconComponent className="h-4 w-4 shrink-0" />
                            <span>{playground.name}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="View all">
                  <Link href="/playgrounds" className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                      View all Playgrounds
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings">
              <Link href="/settings" className="flex items-center gap-2">
                <Settings className="h-4 w-4 shrink-0" />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}