"use client";

import { motion } from "framer-motion";
import { Lightbulb, ShieldAlert, ThumbsUp } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function LessonsLearned({
  workedWell,
  challenges,
  keyLearnings,
}: {
  workedWell: string[];
  challenges: string[];
  keyLearnings: string[];
}) {
  const blocks = [
    { title: "What worked well", icon: ThumbsUp, items: workedWell },
    { title: "Challenges", icon: ShieldAlert, items: challenges },
    { title: "Key learnings", icon: Lightbulb, items: keyLearnings },
  ] as const;

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {blocks.map((b, idx) => {
        const Icon = b.icon;
        return (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
          >
            <Card className="bg-card/70 backdrop-blur">
              <CardHeader className="space-y-1">
                <CardTitle className="flex items-center gap-2 text-base">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  {b.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2 text-sm text-muted-foreground">
                  {b.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/40" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

