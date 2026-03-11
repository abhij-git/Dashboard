"use client";

import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { ParticipationPoint } from "@/lib/demo-data";
import { ChartTooltipFrame } from "@/components/charts/chart-tooltip";

export function ParticipationBarChart({ data }: { data: ParticipationPoint[] }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-64 w-full" />;

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: 8, right: 16, top: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.35} />
          <XAxis dataKey="event" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} width={28} />
          <Tooltip
            cursor={{ fill: "hsl(var(--primary))", opacity: 0.06 }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              const p = payload[0];
              return (
                <ChartTooltipFrame
                  title={`${label}`}
                  rows={[
                    {
                      label: "Participants",
                      value: `${p.value ?? 0}`,
                    },
                  ]}
                />
              );
            }}
          />
          <Bar
            dataKey="participants"
            radius={[10, 10, 10, 10]}
            fill="hsl(var(--chart-1))"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

