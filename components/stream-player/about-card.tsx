"use client";

import React from "react";

import { VerifiedMark } from "../verified-mark";

import { BioModal } from "./bio-modal";

export function AboutCard({
  bio,
  followedByCount,
  hostIdentity,
  hostName,
  viewerIdentity,
}: {
  hostName: string;
  hostIdentity: string;
  viewerIdentity: string;
  bio: string | null;
  followedByCount: number;
}) {
  const hostAsViewer = `host-${hostIdentity}`;
  const isHost = viewerIdentity === hostAsViewer;

  const followedByLabel = followedByCount === 1 ? "Follower" : "Followers";

  return (
    <div className="mt-4 grid gap-4 border-t border-border pt-4 md:grid-cols-2">
      <div className="min-w-0">
        <p className="mb-2 text-xs font-semibold text-muted-foreground">About manavshankar</p>
        <p className="text-sm leading-6">{bio || "This user prefers to keep an air of mystery about them."}</p>
      </div>
      <div className="flex items-end justify-between border-t border-border pt-3 md:border-t-0 md:pt-0">
        <div>
          <p className="text-xs font-semibold text-muted-foreground">{followedByLabel}</p>
          <p className="mt-1 font-display text-xl font-semibold">{followedByCount}</p>
        </div>
      </div>
    </div>
    // <div className="px-4">
    //   <div className="group rounded-xl bg-background p-6 lg:p-10 flex flex-col gap-y-3">
    //     <div className="flex items-center justify-between">
    //       <div className="flex items-center gap-x-2 font-semibold text-lg lg:text-2xl">
    //         About {hostName}
    //         <VerifiedMark />
    //       </div>
    //       {isHost && <BioModal initialValue={bio} />}
    //     </div>
    //     <div className="text-sm text-muted-foreground">
    //       <span className="font-semibold text-primary">{followedByCount}</span>{" "}
    //       {followedByLabel}
    //     </div>
    //     <p className="text-sm">
    //       {bio || "This user prefers to keep an air of mystery about them."}
    //     </p>
    //   </div>
    // </div>
  );
}