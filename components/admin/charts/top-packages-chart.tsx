"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, LabelList, ResponsiveContainer } from "recharts";

const COLORS = ["#10294A", "#2A6FB0", "#F4732E", "#7EB8E8", "#94A3B8"];

export function TopPackagesChart({ data }: { data: { label: string; count: number }[] }) {
  if (data.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
        No package enquiries yet.
      </div>
    );
  }

  return (
    <div style={{ height: Math.max(160, data.length * 40) }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 24, left: 0, bottom: 0 }}>
          <XAxis type="number" hide allowDecimals={false} />
          <YAxis
            type="category"
            dataKey="label"
            width={140}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#334155" }}
          />
          <Tooltip
            formatter={(value) => [`${value} enquir${value === 1 ? "y" : "ies"}`, ""]}
            contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0", fontSize: 12 }}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={18}>
            {data.map((d, i) => (
              <Cell key={d.label} fill={COLORS[i % COLORS.length]} />
            ))}
            <LabelList dataKey="count" position="right" style={{ fill: "#334155", fontSize: 12, fontWeight: 600 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
