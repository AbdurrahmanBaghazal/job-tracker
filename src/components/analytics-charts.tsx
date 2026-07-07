"use client";

import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from "recharts";

type ChartPoint = {
  name: string;
  value: number;
};

const colors = ["#2563eb", "#0f766e", "#d97706", "#dc2626", "#7c3aed", "#475569", "#0891b2", "#16a34a"];

export function AnalyticsCharts({ statusData, sourceData }: { statusData: ChartPoint[]; sourceData: ChartPoint[] }) {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <section className="rounded-lg border bg-card p-5">
        <h2 className="text-base font-semibold">Applications by Status</h2>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={92} label>
                {statusData.map((_, index) => (
                  <Cell key={index} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>
      <section className="rounded-lg border bg-card p-5">
        <h2 className="text-base font-semibold">Applications by Source</h2>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sourceData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
