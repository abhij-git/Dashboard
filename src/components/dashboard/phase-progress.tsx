"use client";

import { motion } from "framer-motion";

import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export type Phase = { label: string; progress: number };

export function PhaseProgress({ phases }: { phases: Phase[] }) {
  return (
    <div className="grid gap-3">
      {phases.map((p, idx) => (
        <motion.div
          key={p.label}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.25, delay: idx * 0.04 }}
          className={cn("rounded-xl border bg-card/70 p-4 backdrop-blur")}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm font-semibold">{p.label}</div>
            <div className="text-xs text-muted-foreground">{p.progress}%</div>
          </div>
          <div className="mt-3">
            <Progress value={p.progress} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

