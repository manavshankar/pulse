import React from "react";

import { getSelf } from "@/lib/auth-service";
import { getStreamByUserId } from "@/lib/stream-service";

import { KeyCard } from "./_components/key-card";
import { ConnectModal } from "./_components/connect-modal";
import { URLCard } from "./_components/url-card";
import { KeyRound, ShieldCheck } from "lucide-react";

export default async function KeysPage() {
  const self = await getSelf();
  const stream = await getStreamByUserId(self.id);

  if (!stream) {
    throw new Error("No stream found");
  }

  return (
    <div className="p-6">
      <div className="max-w-3xl flex items-center justify-between mb-4">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">Stream Keys</h2>
        <ConnectModal />
      </div>
      <div className="max-w-3xl rounded-lg border border-border bg-surface p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-surface-raised text-primary"><KeyRound className="size-5" aria-hidden="true" /></span>
          <div>
            <h3 id="keys-heading" className="font-display text-lg font-semibold">Stream connection</h3>
            <p className="mt-1 text-sm text-muted-foreground">Use these details in your broadcasting software.</p>
          </div>
        </div>
        <URLCard value={stream.serverUrl} />
        <KeyCard value={stream.streamKey} />
        <div className="flex items-start gap-3 rounded-lg border border-border bg-background p-2 mt-4">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-sm leading-6 text-muted-foreground">Your stream key is only used to connect your broadcasting software to Pulse.</p>
        </div>
      </div>
    </div>
  );
}