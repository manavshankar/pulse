import React from "react";
import Link from "next/link";
import type { User } from "@/prisma/generated/client";

import { Thumbnail, ThumbnailSkeleton } from "@/components/thumbnail";
import { UserAvatar, UserAvatarSkeleton } from "@/components/user-avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "./_components/Avatar";

export function ResultCard({
  data,
}: {
  data: {
    user: User;
    isLive: boolean;
    name: string;
    thumbnailUrl: string | null;
  };
}) {
  return (
    <article key={data.user.username} className="group min-w-0 ">
      <a href={`/${data.user.username}`} className="relative block overflow-hidden rounded-lg border border-border bg-surface">
        {data.thumbnailUrl ? 
        <img src={data.thumbnailUrl} alt={` live stream`} className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.025]" />
        : <div className="aspect-video w-full object-cover flex items-center justify-center">
            <UserAvatar
              size="lg"
              showBadge
              username={data.user.username}
              isLive={data.isLive}
              imageUrl={data.user.imageUrl}
            />
          </div>
        }
        {data?.isLive && <span className="absolute left-3 top-3 rounded-sm bg-live px-2 py-1 text-[10px] font-bold text-live-foreground">LIVE</span>}
      </a>
      <div className="mt-3 flex gap-3">
        <Avatar className="size-10 shrink-0 border border-border">
          <AvatarFallback className="bg-surface-raised text-xs font-semibold capitalize">{data.user.username[0]}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <h3 className="truncate font-semibold group-hover:text-primary capitalize">{data.name}</h3>
          <p className="mt-1 truncate text-sm text-muted-foreground">{data.user.username}</p>
        </div>
      </div>
    </article>
    // <Link href={`/${data.user.username}`}>
    //   <div className="h-full w-full space-y-4">
    //     <Thumbnail
    //       src={data.thumbnailUrl}
    //       fallback={data.user.imageUrl}
    //       isLive={data.isLive}
    //       username={data.user.username}
    //     />
    //     <div className="flex gap-x-3">
    //       <UserAvatar
    //         username={data.user.username}
    //         imageUrl={data.user.imageUrl}
    //         isLive={data.isLive}
    //       />
    //       <div className="flex flex-col text-sm overflow-hidden">
    //         <p className="truncate font-semibold hover:text-blue-500">
    //           {data.name}
    //         </p>
    //         <p className="text-muted-foreground">{data.user.username}</p>
    //       </div>
    //     </div>
    //   </div>
    // </Link>
  );
}

export function ResultCardSkeleton() {
  return (
    <div className="h-full w-full space-y-4">
      <ThumbnailSkeleton />
      <div className="flex gap-x-3">
        <UserAvatarSkeleton />
        <div className="flex flex-col gap-y-1">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
    </div>
  );
}