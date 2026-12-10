"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowUpRight, Signal, Users } from "lucide-react";

export function YourCorner() {
  return (
    <>
        <div className="border-t border-border pt-6 hidden lg:block">
            <p className="mb-3 text-xs font-semibold text-muted-foreground">YOUR CORNER</p>
                <Button asChild variant="ghost" className="w-full justify-start gap-3 rounded-lg px-3">
                    <Link href="/dashboard">
                    <Signal className="size-4 text-primary" aria-hidden="true" />
                    Go live on Pulse
                    <ArrowUpRight className="ml-auto size-4 text-muted-foreground" aria-hidden="true" />
                    </Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3 rounded-lg px-3" type="button">
                    <Users className="size-4 text-muted-foreground" aria-hidden="true" />
                    Find your people
                </Button>
            </div>

            <div className="border-t border-border pt-5 text-xs leading-5 text-muted-foreground hidden lg:block">
            <p>About&nbsp; · &nbsp;Guidelines&nbsp; · &nbsp;Help</p>
            <p className="mt-2">© 2026 Pulse Community</p>
        </div>
    </>
  );
}