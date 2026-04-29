"use client";

import { Eye, Users, MousePointer, TrendingUp } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const sampleData = [
  { date: "Mon", views: 45, visitors: 32 },
  { date: "Tue", views: 52, visitors: 38 },
  { date: "Wed", views: 61, visitors: 45 },
  { date: "Thu", views: 58, visitors: 41 },
  { date: "Fri", views: 73, visitors: 55 },
  { date: "Sat", views: 89, visitors: 67 },
  { date: "Sun", views: 78, visitors: 59 },
];

const topItems = [
  { name: "Cappuccino", clicks: 156 },
  { name: "Iced Latte", clicks: 142 },
  { name: "Croissant", clicks: 98 },
];

export default function AnalyticsSnippet() {
  return (
    <div className="flex flex-col gap-4 p-6 bg-zinc-50 rounded-xl border border-zinc-200">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-zinc-200 bg-white p-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100">
              <Eye size={14} className="text-blue-700" />
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase text-zinc-400">
                Views
              </p>
              <p className="text-lg font-bold text-zinc-900">456</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-100">
              <Users size={14} className="text-purple-700" />
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase text-zinc-400">
                Visitors
              </p>
              <p className="text-lg font-bold text-zinc-900">337</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white p-4">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp size={14} className="text-zinc-700" />
          <h3 className="text-xs font-semibold text-zinc-900">Weekly Trend</h3>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <LineChart data={sampleData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10 }}
              stroke="#9ca3af"
              tickLine={false}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "6px",
                fontSize: "11px",
              }}
            />
            <Line
              type="monotone"
              dataKey="views"
              stroke="#6366f1"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="visitors"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white p-4">
        <div className="flex items-center gap-2 mb-3">
          <MousePointer size={14} className="text-zinc-700" />
          <h3 className="text-xs font-semibold text-zinc-900">Top Items</h3>
        </div>
        <div className="space-y-2">
          {topItems.map((item, idx) => (
            <div
              key={item.name}
              className="flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-100 text-[10px] font-bold text-zinc-700">
                  {idx + 1}
                </span>
                <span className="text-zinc-900 font-medium">{item.name}</span>
              </div>
              <span className="text-zinc-600">{item.clicks}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
