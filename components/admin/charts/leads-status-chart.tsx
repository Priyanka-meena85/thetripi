"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, LabelList, ResponsiveContainer } from "recharts";
import { LEAD_STATUS_META, type LeadStatus } from "@/lib/leads";

export function LeadsStatusChart({ data }: { data: { status: LeadStatus; count: number }[] }) {
  const total = data.reduce((sum, d) => sum + d.count, 0);

  if (total === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
        No leads yet.
      </div>
    );
  }

  const chartData = data.map((d) => ({ ...d, label: LEAD_STATUS_META[d.status].label }));

  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 24, left: 0, bottom: 0 }}>
          <XAxis type="number" hide allowDecimals={false} />
          <YAxis
            type="category"
            dataKey="label"
            width={80}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#334155" }}
          />
          <Tooltip
            formatter={(value) => [`${value} lead${value === 1 ? "" : "s"}`, ""]}
            contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0", fontSize: 12 }}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={18}>
            {chartData.map((d) => (
              <Cell key={d.status} fill={LEAD_STATUS_META[d.status].dot} />
            ))}
            <LabelList dataKey="count" position="right" style={{ fill: "#334155", fontSize: 12, fontWeight: 600 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
