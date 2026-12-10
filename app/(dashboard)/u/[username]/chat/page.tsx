import React from "react";

import { getSelf } from "@/lib/auth-service";
import { getStreamByUserId } from "@/lib/stream-service";

import { ToggleCard } from "./_components/toggle-card";
import { Settings2 } from "lucide-react";

export default async function ChatPage() {
  const self = await getSelf();
  const stream = await getStreamByUserId(self.id);

  if (!stream) {
    throw new Error("No stream found");
  }

  return (
    <div className="">
      <div className="mb-4">
        <h1 className="font-display text-2xl font-bold sm:text-3xl">Chat settings</h1>
      </div>
      <div className="max-w-3xl rounded-lg border border-border bg-surface p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-surface-raised text-primary"><Settings2 className="size-5" aria-hidden="true" /></span>
          <div>
            <h3 id="chat-settings-heading" className="font-display text-lg font-semibold">Chat preferences</h3>
            <p className="mt-1 text-sm text-muted-foreground">Choose how your chat feels while you are live.</p>
          </div>
        </div>
        <div className="mt-6 divide-y divide-border">
          <ToggleCard
            field="isChatEnabled"
            label="Enable chat"
            value={stream.isChatEnabled}
            description="Let people tell you what they think."
          />
          <ToggleCard
            field="isChatDelayed"
            label="Delay chat"
            value={stream.isChatDelayed}
            description="Give each person a short pause between messages."
          />
          <ToggleCard
            field="isChatFollowersOnly"
            label="Must be following to chat"
            value={stream.isChatFollowersOnly}
            description="Let channel followers join the conversation."
          />
        </div>
      </div>
    </div>
  );
}