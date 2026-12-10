import React from "react";
import { Logo } from "./logo";
import { Search } from "./search";
import { Actions } from "./actions";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1760px] flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="shrink-0">
          <Logo />
        </div>
        
        <div className="order-3 w-full min-w-0 md:order-none md:mx-auto md:w-auto md:max-w-md md:flex-1">
          <Search />
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Actions />
        </div>
      </div>
    </header>
  );
}