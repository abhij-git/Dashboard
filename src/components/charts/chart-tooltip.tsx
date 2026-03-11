"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export function ChartTooltipFrame({
  title,
  rows,
}: {
  title?: string;
  rows: { label: string; value: string }[];
}) {
  return (
    <div className="rounded-xl border bg-popover/95 p-3 shadow-sm backdrop-blur">
      {title ? (
        <div className="mb-2 text-xs font-semibold text-foreground">{title}</div>
      ) : null}
      <div className="grid gap-1">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-6">
            <div className="text-xs text-muted-foreground">{r.label}</div>
            <div className={cn("text-xs font-semibold text-foreground")}>
              {r.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

