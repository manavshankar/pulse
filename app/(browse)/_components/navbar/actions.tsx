import React from "react";
import Link from "next/link";
import { Clapperboard } from "lucide-react";
import { SignInButton, UserButton} from "@clerk/nextjs";
import { currentUser } from '@clerk/nextjs/server'

import { Button } from "@/components/ui/button";

export async function Actions() {
  const user = await  currentUser()

  return (
    // <div className="ml-auto flex items-center gap-2">
    //   <Button asChild variant="ghost" className="gap-2 rounded-lg px-3">
    //     <Link to="/dashboard">
    //       <CircleUserRound className="size-4" aria-hidden="true" />
    //       <span className="hidden sm:inline">Dashboard</span>
    //     </Link>
    //   </Button>
    //   <Avatar className="size-9 border border-border">
    //     <AvatarFallback className="bg-surface-raised text-xs font-semibold text-foreground">KA</AvatarFallback>
    //   </Avatar>
    // </div>
    <div className="flex items-center justify-end gap-x-2 ml-4 lg:ml-0">
      {!user && (
        <SignInButton>
          <Button variant="ghost">Login</Button>
        </SignInButton>
      )}
      {!!user && (
        <div className="flex items-center gap-x-4">
          <Button
            asChild variant="ghost" className="gap-2 rounded-lg px-3"
          >
            <Link href={`/u/${user.username}`}>
              <Clapperboard className="size-4" aria-hidden="true"/>
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
          </Button>
          <UserButton afterSignOutUrl="/" />
        </div>
      )}
    </div>
  );
}