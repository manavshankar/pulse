import React from "react";

import { getStreams } from "@/lib/feed-service";
import { Skeleton } from "@/components/ui/skeleton";

import { ResultCard, ResultCardSkeleton } from "../result-card";
import { Compass, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export async function Results() {
  const data = await getStreams();

  return (
    <div>
      <div className="mb-4 flex flex-col justify-between gap-4">
        <div>
          <p className="mb-1 flex items-center gap-2 text-xs font-semibold text-primary">
            <Sparkles className="size-4" aria-hidden="true" /> PICKED FOR YOU
          </p>
          <h1 id="featured-heading" className="font-display text-2xl font-bold sm:text-3xl">Find your next favourite</h1>
        </div>
        <article className="relative isolate overflow-hidden rounded-lg border border-border bg-surface shadow-card">
          <img
            src="/pulse-feature.jpg"
            alt="Squad of sci-fi competitors racing through a floating canyon arena"
            className="aspect-[16/8] w-full object-cover sm:aspect-[16/7]"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-overlay via-overlay/35 to-transparent" />
          <div className="absolute left-4 top-4 flex items-center gap-2 sm:left-6 sm:top-6">
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-live px-2.5 py-1 text-[11px] font-bold text-live-foreground">
              <span className="live-pulse size-1.5 rounded-full bg-live-foreground" /> LIVE
            </span>
            <span className="rounded-sm bg-background/80 px-2.5 py-1 text-[11px] font-semibold text-foreground backdrop-blur">2.4k watching</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-6">
            <div className="max-w-2xl">
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
                <span className="grid size-7 place-items-center rounded-full bg-surface-raised text-xs text-foreground">NS</span>
                NovaSignal <span className="text-muted-foreground">· Signal Breaker</span>
              </p>
              <h2 className="font-display text-2xl font-bold sm:text-4xl">Final round. No resets.</h2>
              <p className="mt-2 text-sm text-foreground/80">The last team standing takes the whole arena.</p>
            </div>
            <Button asChild className="shrink-0 gap-2 rounded-lg">
              <a href="#stream-grid">Browse live channels <Compass aria-hidden="true" /></a>
            </Button>
          </div>
          </article>
      </div>
      {data.length === 0 && (
        <div className="text-muted-foreground text-sm">No streams found.</div>
      )}
      <div>
        <h2 id="live-heading" className="font-display text-xl font-bold">Live streams</h2>
        <p className="mt-1 text-sm text-muted-foreground mb-4">A little something for your next break.</p>
      </div>
      <div id="stream-grid" className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {data.map((result) => (
          <ResultCard key={result.id} data={result} />
        ))}
      </div>
    </div>
  );
}

export function ResultsSkeleton() {
  return (
    <div>
      <Skeleton className="h-8 w-[290px] mb-4" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {[...Array(4)].map((_, i) => (
          <ResultCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}