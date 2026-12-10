"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useSidebar } from "@/store/use-sidebar";
import { UserAvatar } from "@/components/user-avatar";
import { LiveBadge } from "@/components/live-badge";

export function UserItem({
  username,
  imageUrl,
  isLive,
  name,
}: {
  username: string;
  imageUrl: string;
  isLive?: boolean;
  name : string;
}) {
  const pathname = usePathname();

  const { collapsed } = useSidebar((state) => state);

  const href = `/${username}`;
  const isActive = pathname === href;

  return (
    <a
      href={href}
      className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-surface"
    >
      <div className="relative size-12 shrink-0 overflow-hidden rounded-md">
        <img src={imageUrl} alt="" className="size-full object-cover" />
        {isLive && <span className="absolute bottom-1 left-1 rounded bg-live px-1.5 py-0.5 text-[9px] font-bold text-live-foreground">LIVE</span>}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold group-hover:text-primary capitalize">{name}</p>
        {/* <p className="truncate text-xs text-muted-foreground">{stream.title}</p> */}
        {/* <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-live" /> {stream.viewers} watching
        </p> */}
      </div>
    </a>
    // <Button
    //   asChild
    //   variant="ghost"
    //   className={cn(
    //     "w-full h-12",
    //     collapsed ? "justify-center" : "justify-start",
    //     isActive && "bg-accent"
    //   )}
    // >
    //   <Link href={href}>
    //     <div
    //       className={cn(
    //         "flex items-center w-full gap-x-4",
    //         collapsed && "justify-center"
    //       )}
    //     >
    //       <UserAvatar imageUrl={imageUrl} username={username} isLive={isLive} />
    //       {!collapsed && <p className="truncate">{username}</p>}
    //       {!collapsed && isLive && <LiveBadge className="ml-auto" />}
    //     </div>
    //   </Link>
    // </Button>
  );
}

export function UserItemSkeleton() {
  return (
    <li className="flex items-center gap-x-4 px-3 py-2">
      <Skeleton className="min-h-[32px] min-w-[32px] rounded-full" />
      <div className="flex-1">
        <Skeleton className="h-6" />
      </div>
    </li>
  );
}