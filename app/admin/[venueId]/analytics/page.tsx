"use client";

import { use, useEffect, useState } from "react";
import { supabaseStore } from "../../../lib/supabase-store";
import {
  Analytics,
  MenuItem,
  Category,
  AnalyticsDateRange,
  AnalyticsHourly,
} from "../../../lib/types";
import {
  Eye,
  MousePointer,
  TrendingUp,
  Users,
  Smartphone,
  Download,
  Calendar,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { formatDateForRange, exportToCSV } from "../../../lib/analytics-utils";

type DateRange = "7" | "30" | "all";

export default function AnalyticsPage({
  params,
}: {
  params: Promise<{ venueId: string }>;
}) {
  const { venueId } = use(params);

  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [dateRangeData, setDateRangeData] = useState<AnalyticsDateRange[]>([]);
  const [hourlyData, setHourlyData] = useState<AnalyticsHourly[]>([]);
  const [selectedRange, setSelectedRange] = useState<DateRange>("7");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const today = new Date().toISOString().split("T")[0];
        const startDate =
          selectedRange === "all"
            ? "2020-01-01"
            : formatDateForRange(parseInt(selectedRange));

        const [
          analyticsData,
          itemsData,
          categoriesData,
          rangeData,
          hourlyAnalytics,
        ] = await Promise.all([
          supabaseStore.getAnalytics(venueId),
          supabaseStore.getItems(venueId),
          supabaseStore.getCategories(venueId),
          supabaseStore.getAnalyticsDateRange(venueId, startDate, today),
          supabaseStore.getHourlyAnalytics(venueId, today),
        ]);
        setAnalytics(analyticsData);
        setItems(itemsData);
        setCategories(categoriesData);
        setDateRangeData(rangeData);
        setHourlyData(hourlyAnalytics);
        setLoading(false);
      } catch (err) {
        setError("Failed to load analytics");
        console.error(err);
        setLoading(false);
      }
    };
    fetchData();
  }, [venueId, selectedRange]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900 dark:border-red-800 dark:bg-red-900/20 dark:text-red-200">
        <h2 className="font-semibold">Error</h2>
        <p className="mt-1 text-sm">{error}</p>
      </div>
    );
  }

  if (!analytics) return null;

  const totalClicks = Object.values(analytics.itemClicks).reduce(
    (a, b) => a + b,
    0,
  );

  const topItems = items
    .map((item) => ({ ...item, clicks: analytics.itemClicks[item.id] || 0 }))
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 5);

  const categoryData = categories
    .map((cat) => ({
      name: cat.name,
      views: analytics.categoryViews?.[cat.id] || 0,
    }))
    .filter((c) => c.views > 0);

  const deviceData = [
    { name: "Mobile", value: analytics.deviceBreakdown?.mobile || 0 },
    { name: "Desktop", value: analytics.deviceBreakdown?.desktop || 0 },
    { name: "Tablet", value: analytics.deviceBreakdown?.tablet || 0 },
  ].filter((d) => d.value > 0);

  const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981"];

  const heatmapData = Array.from({ length: 24 }, (_, i) => {
    const hourData = hourlyData.find((h) => h.hour === i);
    return {
      hour: `${i.toString().padStart(2, "0")}:00`,
      views: hourData?.views || 0,
    };
  });

  const handleExport = () => {
    const exportData = dateRangeData.map((d) => ({
      Date: d.date,
      "Menu Views": d.menuViews,
      "Unique Visitors": d.uniqueVisitors,
      "Item Clicks": d.itemClicks,
    }));
    exportToCSV(exportData, `analytics-${venueId}-${selectedRange}days.csv`);
  };

  return (
    <div className="flex flex-col gap-6 text-zinc-900 dark:text-zinc-100">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Analytics</h1>
            <p className="mt-1 text-sm text-zinc-500">
              Comprehensive insights into your menu performance.
            </p>
          </div>
          <div className="flex gap-2">
            <div className="flex gap-1 rounded-lg border border-zinc-200 p-1 dark:border-zinc-700">
              <button
                onClick={() => setSelectedRange("7")}
                className={`rounded px-3 py-1 text-sm font-medium transition ${
                  selectedRange === "7"
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
                }`}
              >
                7 days
              </button>
              <button
                onClick={() => setSelectedRange("30")}
                className={`rounded px-3 py-1 text-sm font-medium transition ${
                  selectedRange === "30"
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
                }`}
              >
                30 days
              </button>
              <button
                onClick={() => setSelectedRange("all")}
                className={`rounded px-3 py-1 text-sm font-medium transition ${
                  selectedRange === "all"
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
                }`}
              >
                All time
              </button>
            </div>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
            >
              <Download size={16} />
              Export CSV
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
              <Eye size={20} className="text-blue-700 dark:text-blue-300" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-zinc-400">
                Menu Views
              </p>
              <p className="text-2xl font-bold">
                {analytics.menuViews.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900">
              <Users
                size={20}
                className="text-purple-700 dark:text-purple-300"
              />
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-zinc-400">
                Unique Visitors
              </p>
              <p className="text-2xl font-bold">
                {(analytics.uniqueVisitors || 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900">
              <MousePointer
                size={20}
                className="text-green-700 dark:text-green-300"
              />
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-zinc-400">
                Item Clicks
              </p>
              <p className="text-2xl font-bold">
                {totalClicks.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900">
              <Smartphone
                size={20}
                className="text-orange-700 dark:text-orange-300"
              />
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-zinc-400">
                Mobile Users
              </p>
              <p className="text-2xl font-bold">
                {(analytics.deviceBreakdown?.mobile || 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp size={18} />
            <h2 className="font-semibold">Menu Views Over Time</h2>
          </div>
          {dateRangeData.length === 0 ? (
            <p className="text-sm text-zinc-400">No data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={dateRangeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                  stroke="#9ca3af"
                />
                <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="menuViews"
                  stroke="#6366f1"
                  name="Views"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="uniqueVisitors"
                  stroke="#8b5cf6"
                  name="Unique Visitors"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp size={18} />
            <h2 className="font-semibold">Popular Items</h2>
          </div>
          {topItems.length === 0 ? (
            <p className="text-sm text-zinc-400">No data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={topItems.slice(0, 5)} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={100}
                  tick={{ fontSize: 12 }}
                  stroke="#9ca3af"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="clicks" fill="#6366f1" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div className="mb-4 flex items-center gap-2">
            <Smartphone size={18} />
            <h2 className="font-semibold">Device Breakdown</h2>
          </div>
          {deviceData.length === 0 ? (
            <p className="text-sm text-zinc-400">No data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {deviceData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp size={18} />
            <h2 className="font-semibold">Category Performance</h2>
          </div>
          {categoryData.length === 0 ? (
            <p className="text-sm text-zinc-400">No data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="views"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <div className="mb-4 flex items-center gap-2">
          <Calendar size={18} />
          <h2 className="font-semibold">Peak Viewing Hours (Today)</h2>
        </div>
        {heatmapData.every((d) => d.views === 0) ? (
          <p className="text-sm text-zinc-400">No data yet for today.</p>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={heatmapData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="hour" tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="views" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp size={18} />
          <h2 className="font-semibold">Top Items</h2>
        </div>
        {topItems.length === 0 ? (
          <p className="text-sm text-zinc-400">No data yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {topItems.map((item, idx) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg bg-zinc-50 px-4 py-3 dark:bg-zinc-700"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-200 text-xs font-bold text-zinc-700 dark:bg-zinc-600 dark:text-zinc-200">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-zinc-400">
                      {item.clicks} clicks
                    </p>
                  </div>
                </div>
                <div className="h-2 w-32 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-600">
                  <div
                    className="h-full rounded-full bg-zinc-900 dark:bg-white"
                    style={{
                      width: `${topItems[0].clicks ? (item.clicks / topItems[0].clicks) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
