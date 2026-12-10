"use client";

import React, { useState } from "react";
import { CheckIcon, Copy } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CopyButton({ value }: { value?: string }) {
  const [isCopied, setIsCopied] = useState(false);

  const onCopy = () => {
    if (!value) return;

    setIsCopied(true);
    navigator.clipboard.writeText(value);
    setTimeout(() => {
      setIsCopied(false);
    }, 1000);
  };

  const Icon = isCopied ? CheckIcon : Copy;

  return (
    <Button
      type="button"
      onClick={onCopy}
      // disabled={!value || isCopied}
      variant="outline"
      size="icon"
      className="size-11 shrink-0 rounded-lg"
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
    </Button>
  );
}