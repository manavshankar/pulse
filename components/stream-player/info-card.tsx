"use client";

import React from "react";
import Image from "next/image";
import { Camera, Pencil } from "lucide-react";

import { Separator } from "@/components/ui/separator";

import { InfoModal } from "./info-modal";
import { Button } from "../ui/button";

export function InfoCard({
  name,
  thumbnailUrl,
  hostIdentity,
  viewerIdentity,
}: {
  name: string;
  thumbnailUrl: string | null;
  hostIdentity: string;
  viewerIdentity: string;
}) {
  const hostAsViewer = `host-${hostIdentity}`;
  const isHost = viewerIdentity === hostAsViewer;

  if (!isHost) return null;

  return (
    <div className="mt-5">
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <div>
          <h4 className="font-semibold">Edit your stream info</h4>
          <p className="mt-1 text-sm text-muted-foreground">Maximize your visibility</p>
        </div>
        <InfoModal initialName={name} initialThumbnailUrl={thumbnailUrl} />
      </div>
      <div className="mt-4 grid gap-4 border-t border-border pt-4 md:grid-cols-2">
        <div className="min-w-0">
          <p className="mb-2 text-xs font-semibold text-muted-foreground">Name</p>
          <h3 className="truncate text-sm font-medium">{name}</h3>
        </div>
        <div className="min-w-0">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-muted-foreground">Thumbnail</p>
          </div>
          {thumbnailUrl && <Image src={thumbnailUrl} alt="Stream thumbnail" className="aspect-video w-full max-w-48 rounded-md border border-border object-cover" />}
        </div>
      </div>
    </div>
  );
}