"use client";

import React from "react";

import { cn } from "@/lib/utils";
import { useCreatorSidebar } from "@/store/use-creator-sidebar";

export function Wrapper({ children }: { children: React.ReactNode }) {
  const { collapsed } = useCreatorSidebar((state) => state);

  return (
    <aside
      className={cn(
        "flex flex-col w-full lg:w-60 lg:min-h-full z-20"
      )}
    >
      {children}
    </aside>
  );
}