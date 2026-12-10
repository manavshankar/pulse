"use client";

import React from "react";
import { LucideIcon } from "lucide-react";
import Link from "next/link";

import { useCreatorSidebar } from "@/store/use-creator-sidebar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

export function NavItem({
  href,
  icon: Icon,
  label,
  isActive,
}: {
  icon: LucideIcon;
  label: string;
  href: string;
  isActive: boolean;
}) {
  const { collapsed } = useCreatorSidebar((state) => state);

  return (
    <Link href={href}>
      <Button
        type="button"
        variant={isActive ? "secondary" : "ghost"}
        // onClick={() => setActiveSection(title)}
        className="shrink-0 justify-start gap-3 rounded-lg px-3 xl:w-full"
      >
        <Icon className={`size-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} aria-hidden="true" />
        {label}
      </Button>
    </Link>
  );
}

export function NavItemSkeleton() {
  return (
    <li className="flex items-center gap-x-4 px-3 py-2">
      <Skeleton className="min-h-[48px] min-w-[48px] rounded-md" />
      <div className="flex-1 hidden lg:block">
        <Skeleton className="h-6" />
      </div>
    </li>
  );
}