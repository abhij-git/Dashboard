"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";

import type { InitiativeMilestone } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

export function InitiativeTimeline({
  items,
  activeIndex = 3,
}: {
  items: InitiativeMilestone[];
  activeIndex?: number;
}) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-2 h-[calc(100%-8px)] w-px bg-border md:left-6" />

      <div className="grid gap-4">
        {items.map((m, idx) => {
          const done = idx < activeIndex;
          const active = idx === activeIndex;

          return (
            <motion.div
              key={`${m.range}-${m.phase}`}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="relative pl-12 md:pl-16"
            >
              <div className="absolute left-2 top-1 md:left-4">
                <div
                  className={cn(
                    "grid h-7 w-7 place-items-center rounded-full border bg-background",
                    done && "border-primary/30 bg-primary/10",
                    active && "border-primary bg-primary/15 shadow-sm",
                  )}
                >
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  ) : (
                    <Circle
                      className={cn(
                        "h-4 w-4",
                        active ? "text-primary" : "text-muted-foreground",
                      )}
                    />
                  )}
                </div>
              </div>

              <div
                className={cn(
                  "rounded-xl border bg-card/70 p-4 backdrop-blur",
                  active && "border-primary/40",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-semibold">{m.phase}</div>
                  <div className="text-xs text-muted-foreground">{m.range}</div>
                </div>
                <ul className="mt-2 grid gap-1 text-sm text-muted-foreground">
                  {m.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/40" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

