"use client";

import { Eye, Users, MousePointer, TrendingUp } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  Legend,
} from "recharts";

const sampleData = [
  { date: "05-02", menuViews: 45, uniqueVisitors: 32 },
  { date: "05-03", menuViews: 52, uniqueVisitors: 38 },
  { date: "05-04", menuViews: 61, uniqueVisitors: 45 },
  { date: "05-05", menuViews: 58, uniqueVisitors: 41 },
  { date: "05-06", menuViews: 73, uniqueVisitors: 55 },
  { date: "05-07", menuViews: 89, uniqueVisitors: 67 },
  { date: "05-08", menuViews: 78, uniqueVisitors: 59 },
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
              <p className="text-[10px] font-medium uppercase text-zinc-600">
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
              <p className="text-[10px] font-medium uppercase text-zinc-600">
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
          <h3 className="text-xs font-semibold text-zinc-900">Menu Views Over Time</h3>
        </div>
        <ResponsiveContainer width="100%" height={140}>
          <LineChart data={sampleData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10 }}
              stroke="#9ca3af"
              tickLine={false}
            />
            <YAxis tick={{ fontSize: 10 }} stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "6px",
                fontSize: "11px",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "11px" }} />
            <Line
              type="monotone"
              dataKey="menuViews"
              stroke="#6366f1"
              name="Views"
              strokeWidth={2}
            >
              <LabelList
                dataKey="menuViews"
                position="top"
                style={{ fontSize: 9, fill: "#6366f1" }}
              />
            </Line>
            <Line
              type="monotone"
              dataKey="uniqueVisitors"
              stroke="#8b5cf6"
              name="Unique Visitors"
              strokeWidth={2}
            >
              <LabelList
                dataKey="uniqueVisitors"
                position="top"
                style={{ fontSize: 9, fill: "#8b5cf6" }}
              />
            </Line>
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
