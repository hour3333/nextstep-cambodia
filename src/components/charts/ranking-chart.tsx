"use client";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

/** Grouped bar chart of record counts (platform comparison, not a ranking). */
export function RankingChart({
  data,
  labels,
}: {
  data: { type: string; universities: number; programs: number; withWebsite: number }[];
  labels: { universities: string; programs: string; withWebsite: string };
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
          <XAxis dataKey="type" tickLine={false} axisLine={false} />
          <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
          <Tooltip cursor={{ fill: "#f3f4f6" }} />
          <Legend />
          <Bar dataKey="universities" name={labels.universities} fill="#2563eb" radius={[4, 4, 0, 0]} />
          <Bar dataKey="programs" name={labels.programs} fill="#111827" radius={[4, 4, 0, 0]} />
          <Bar dataKey="withWebsite" name={labels.withWebsite} fill="#93c5fd" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
