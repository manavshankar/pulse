"use client";

import React, { useState } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { CopyButton } from "./copy-button";
import { Eye, EyeOff } from "lucide-react";

export function KeyCard({ value }: { value: string | null }) {
  const [show, setShow] = useState(false);

  return (
    <div className="rounded-xl pt-6">
      <p className="mb-2 block text-sm font-medium">Stream Key</p>
      <div className="space-y-2 w-full">
        <div className="w-full flex items-center gap-x-2">
          <Input
            value={value || ""}
            readOnly
            placeholder="Stream Key"
            type={show ? "text" : "password"}
            className="h-11 rounded-lg border-border bg-background font-mono text-sm"
          />
          <CopyButton value={value || ""} />
          <Button type="button" size="icon" variant="outline" onClick={() => setShow(!show)} className="size-11 shrink-0 rounded-lg">
            {show ? <EyeOff aria-hidden="true" className="h-4 w-4" /> : <Eye aria-hidden="true" className="h-4 w-4" />}
          </Button>
        </div>
        <p aria-live="polite" className="mt-2 min-h-5 text-xs text-muted-foreground">Keep your stream key private. Reset it if it is ever exposed.</p>
      </div>
    </div>
  );
}