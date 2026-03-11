"use client";

import * as React from "react";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import type { DomainSlice } from "@/lib/demo-data";
import { ChartTooltipFrame } from "@/components/charts/chart-tooltip";

const COLORS = [
  "hsl(var(--chart-2))",
  "hsl(var(--chart-1))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
];

export function DomainPieChart({ data }: { data: DomainSlice[] }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-72 w-full" />;

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const p = payload[0];
              const name = String(p.name ?? "");
              const value = String(p.value ?? "0");
              return (
                <ChartTooltipFrame
                  title="AI domains"
                  rows={[{ label: name, value: `${value}%` }]}
                />
              );
            }}
          />
          <Pie
            data={data}
            dataKey="value"
            nameKey="domain"
            innerRadius={64}
            outerRadius={96}
            paddingAngle={3}
            stroke="hsl(var(--background))"
            strokeWidth={2}
            isAnimationActive
          >
            {data.map((_, idx) => (
              <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

