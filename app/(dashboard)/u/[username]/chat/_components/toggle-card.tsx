"use client";

import React, { useTransition } from "react";
import { toast } from "sonner";

import { Switch } from "@/components/ui/switch";
import { updateStream } from "@/actions/stream"
import { Skeleton } from "@/components/ui/skeleton";

type FieldTypes = "isChatEnabled" | "isChatDelayed" | "isChatFollowersOnly";

export function ToggleCard({
  field,
  label,
  value = false,
  description,
}: {
  field: FieldTypes;
  label: string;
  value: boolean;
  description: string;
}) {
  const [isPending, startTransition] = useTransition();

  const onChange = async () => {
    startTransition(() => {
      updateStream({ [field]: !value })
        .then(() => toast.success("Chat settings updated"))
        .catch(() =>
          toast.error("Something went wrong, failed to update chat settings")
        );
    });
  };

  return (
    <div className="flex items-center justify-between gap-5 py-4 first:pt-0 last:pb-0">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">{description}</p>
      </div>
      <div className="space-y-2">
        <Switch
          disabled={isPending}
          onCheckedChange={onChange}
          checked={value}
        >
          {value ? "On" : "Off"}
        </Switch>
      </div>
    </div>
  );
}

export function ToggleCardSkeleton() {
  return <Skeleton className="rounded-xl p-10 w-full" />;
}