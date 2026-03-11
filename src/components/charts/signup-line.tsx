"use client";

import * as React from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { SignupPoint } from "@/lib/demo-data";
import { ChartTooltipFrame } from "@/components/charts/chart-tooltip";

export function SignupLineChart({ data }: { data: SignupPoint[] }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-64 w-full" />;

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ left: 8, right: 16, top: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.35} />
          <XAxis dataKey="week" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} width={28} />
          <Tooltip
            cursor={{ stroke: "hsl(var(--primary))", opacity: 0.15 }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              const p = payload[0];
              return (
                <ChartTooltipFrame
                  title={`Signups • ${label}`}
                  rows={[
                    {
                      label: "Students",
                      value: `${p.value ?? 0}`,
                    },
                  ]}
                />
              );
            }}
          />
          <Line
            type="monotone"
            dataKey="signups"
            stroke="hsl(var(--chart-2))"
            strokeWidth={2.5}
            dot={{ r: 3, strokeWidth: 2, fill: "hsl(var(--background))" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

