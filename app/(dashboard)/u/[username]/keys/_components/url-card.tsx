import React from "react";

import { Input } from "@/components/ui/input";

import { CopyButton } from "./copy-button";

export function URLCard({ value }: { value: string | null }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl pt-6">
      <p className="mb-2 block text-sm font-medium">Server URL</p>
      <div className="space-y-2 w-full">
        <div className="w-full flex items-center gap-x-2">
          <Input value={value || ""} readOnly placeholder="Server URL" className="h-11 rounded-lg border-border bg-background font-mono text-sm" />
          <CopyButton value={value || ""} />
        </div>
      </div>
    </div>
  );
}