"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { Fullscreen, KeyRound, MessagesSquare, Users } from "lucide-react";

import { NavItem, NavItemSkeleton } from "./nav-item";
import { Avatar, AvatarFallback } from "@/app/(browse)/(home)/_components/Avatar";

export function Navigation() {
  const pathname = usePathname();
  const { user } = useUser();

  const routes = [
    {
      label: "Stream",
      href: `/u/${user?.username}`,
      icon: Fullscreen,
    },
    {
      label: "Keys",
      href: `/u/${user?.username}/keys`,
      icon: KeyRound,
    },
    {
      label: "Chat",
      href: `/u/${user?.username}/chat`,
      icon: MessagesSquare,
    },
    {
      label: "Community",
      href: `/u/${user?.username}/community`,
      icon: Users,
    },
  ];

  if (!user?.username) {
    return (
      <ul className="space-y-2">
        {[...Array(4)].map((_, i) => (
          <NavItemSkeleton key={i} />
        ))}
      </ul>
    );
  }

  return (
    <ul className="space-y-2 px-2 lg:pt-0">
      <div className="mb-5 flex items-center justify-between lg:block">
        <div>
          <p className="text-xs font-semibold text-muted-foreground">CREATOR STUDIO</p>
          <h1 className="mt-1 font-display text-xl font-bold">Your channel</h1>
        </div>
        {/* <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-muted-foreground xl:mt-4"> */}
          {/* <span className={`size-2 rounded-full ${isLive ? "live-pulse bg-live" : "bg-muted-foreground"}`} /> */}
          {/* {isLive ? "Online" : "Offline"} */}
        {/* </span> */}
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
        {routes.map((route) => (
          <NavItem
            key={route.href}
            {...route}
            isActive={pathname === route.href}
          />
        ))}
      </div>
      <div className="mt-7 hidden border-t border-border pt-5 lg:block">
        <div className="flex items-center gap-3">
          <Avatar className="size-10 border border-border">
            <AvatarFallback className="bg-surface-raised text-xs font-semibold capitalize">{user.username[0]}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user.fullName}</p>
            <p className="truncate text-xs text-muted-foreground">@{user.username}</p>
          </div>
        </div>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">Your studio, your community, your next big moment.</p>
      </div>
    </ul>
  );
}