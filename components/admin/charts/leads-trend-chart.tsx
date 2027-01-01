"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

type Point = { date: string; count: number };

function formatShortDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export function LeadsTrendChart({ data }: { data: Point[] }) {
  const allZero = data.every((d) => d.count === 0);

  return (
    <div className="h-64 w-full">
      {allZero ? (
        <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
          No leads in this period yet.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="leadsTrendFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2A6FB0" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#2A6FB0" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#E2E8F0" strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickFormatter={formatShortDate}
              tick={{ fontSize: 11, fill: "#64748B" }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
              minTickGap={24}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 11, fill: "#64748B" }}
              axisLine={false}
              tickLine={false}
              width={28}
            />
            <Tooltip
              formatter={(value) => [`${value} lead${value === 1 ? "" : "s"}`, ""]}
              labelFormatter={(label) => formatShortDate(String(label))}
              contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0", fontSize: 12 }}
            />
            <Area
              type="monotone"
              dataKey="count"
              stroke="#2A6FB0"
              strokeWidth={2}
              fill="url(#leadsTrendFill)"
              activeDot={{ r: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
