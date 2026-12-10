import React from "react";
import { Logo } from "./logo";
import { Actions } from "./actions";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1760px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="min-w-0 shrink-0">
          <Logo />
        </div>

        <div className="ml-auto flex min-w-0 shrink-0 items-center gap-2">
          <Actions />
        </div>
      </div>
    </header>
  );
}