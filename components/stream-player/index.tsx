"use client";

import React from "react";
import { LiveKitRoom } from "@livekit/components-react";

import { useViewerToken } from "@/hooks/use-viewer-token";
import { useChatSidebar } from "@/store/use-chat-sidebar";
import { cn } from "@/lib/utils";

import { ChatToggle } from "./chat-toggle";
import { InfoCard } from "./info-card";
import { AboutCard } from "./about-card";
import { Video, VideoSkeleton } from "./video";
import { Chat, ChatSkeleton } from "./chat";
import { Header, HeaderSkeleton } from "./header";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import { Radio } from "lucide-react";

type CustomStream = {
  id: string;
  isChatEnabled: boolean;
  isChatDelayed: boolean;
  isChatFollowersOnly: boolean;
  isLive: boolean;
  thumbnailUrl: string | null;
  name: string;
};

type CustomUser = {
  id: string;
  username: string;
  bio: string | null;
  stream: CustomStream | null;
  imageUrl: string;
  // name: string;
  _count: {
    followedBy: number;
  };
};

export function StreamPlayer({
  user,
  stream,
  isFollowing,
}: {
  user: CustomUser;
  stream: CustomStream;
  isFollowing: boolean;
}) {
  const { identity, name, token } = useViewerToken(user.id);
  const { collapsed } = useChatSidebar((state) => state);
  const pathname  = usePathname();

  const isHost = identity === `host-${user.id}`;
  const isOnDashboard = pathname.startsWith(`/u/${user.username}`);

  if (!token || !identity || !name) {
    return <StreamPlayerSkeleton />;
  }

  return (
    <>
      {/* {collapsed && (
        <div className="hidden lg:block fixed top-[100px] right-2 z-50">
          <ChatToggle />
        </div>
      )} */}
      <LiveKitRoom
        token={token}
        serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_WS_URL}
        className={cn(
          "grid grid-cols-1 xl:grid-cols-12 h-full",
        )}
      >
        <div className="space-y-4 col-span-9 lg:overflow-y-auto hidden-scrollbar pb-10">
          <div className="col-span-1 lg:col-span-2 xl:col-span-2 2xl:col-span-5 hidden-scrollbar">
            {isHost && (
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Welcome back, {user.username}</p>
                  <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">Stream</h2>
                </div>
              </div>
            )}
          </div>
          <Video hostName={user.username} hostIdentity={user.id} />
          <div className="rounded-lg border border-border bg-surface p-4 sm:p-5">
            <Header
              imageUrl={user.imageUrl}
              hostName={user.username}
              hostIdentity={user.id}
              isFollowing={isFollowing}
              name={stream.name}
              viewerIdentity={identity}
            />
            <InfoCard
              hostIdentity={user.id}
              viewerIdentity={identity}
              name={stream.name}
              thumbnailUrl={stream.thumbnailUrl}
            />
            <AboutCard
              hostName={user.username}
              hostIdentity={user.id}
              viewerIdentity={identity}
              bio={user.bio}
              followedByCount={user._count.followedBy}
            />
          </div>
        </div>
        <div className={cn("col-span-1 lg:col-span-3")}>
          <Chat
            viewerName={name}
            hostName={user.username}
            hostIdentity={user.id}
            isFollowing={isFollowing}
            isChatEnabled={stream.isChatEnabled}
            isChatDelayed={stream.isChatDelayed}
            isChatFollowersOnly={stream.isChatFollowersOnly}
          />
        </div>
      </LiveKitRoom>
    </>
  );
}

export function StreamPlayerSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:gap-y-0 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-6 h-full">
      <div className="space-y-4 col-span-1 lg:col-span-2 xl:col-span-2 2xl:col-span-5 lg:overflow-y-auto hidden-scrollbar pb-10">
        <VideoSkeleton />
        <HeaderSkeleton />
      </div>
      <div className="col-span-1 bg-background">
        <ChatSkeleton />
      </div>
    </div>
  );
}