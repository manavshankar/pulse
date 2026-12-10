"use client";

import React from "react";
import type { User } from "@/prisma/generated/client";

import { useSidebar } from "@/store/use-sidebar";

import { UserItem, UserItemSkeleton } from "./user-item";

export function Recommended({
  data,
}: {
  data: (User & { stream: { isLive: boolean } | null })[];
}) {
  const { collapsed } = useSidebar((state) => state);

  const showLabel = !collapsed && data.length > 0;

  return (
    <div>
      <div className="mb-4">
        <p className="font-display text-base font-semibold">Reccommended</p>
      </div>
      <ul className="flex flex-row lg:flex-col pace-y-2">
        {data && data.map((user) => (
          <UserItem
            key={user.id}
            imageUrl={user.imageUrl}
            username={user.username}
            isLive={user.stream?.isLive}
            name={user.name}
          />
        ))}
      </ul>
    </div>
  );
}

export function RecommendedSkeleton() {
  return (
    <ul className="px-2">
      {[...Array(3)].map((_, i) => (
        <UserItemSkeleton key={i} />
      ))}
    </ul>
  );
}