import React from "react";

import { getRecommended } from "@/lib/recommended-service";
import { getFollwedUser } from "@/lib/follow-service";

import { Wrapper } from "./wrapper";
import { Toggle, ToggleSkeleton } from "./toggle";
import { Recommended, RecommendedSkeleton } from "./recommended";
import { Following, FollowingSkeleton } from "./following";
import { YourCorner } from "./yourcorner";

export async function Sidebar() {
  const recommended = await getRecommended();
  const following = await getFollwedUser();

  return (
    <Wrapper>
      {/* <Toggle /> */}
      <div className="flex lg:flex-col flex-row space-y-4 lg:mx-4 lg:pt-0">
        <Following data={following} />
        <Recommended data={recommended} />
        <YourCorner/>
      </div>
    </Wrapper>
  );
}

export function SidebarSkeleton() {
  return (
    <aside className="flex flex-col w-full lg:w-60 lg:min-h-full bg-background border-r border-[#2D2E35] ">
      {/* <ToggleSkeleton /> */}
      <FollowingSkeleton />
      <RecommendedSkeleton />
    </aside>
  );
}