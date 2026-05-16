"use client";

import { useState } from "react";
import {
  Eye,
  MousePointer,
  TrendingUp,
  Users,
  Smartphone,
  Download,
  Calendar,
  HelpCircle,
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
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { exportToCSV } from "@/app/lib/analytics-utils";

type DateRange = "today" | "7" | "30" | "all";

const mockAnalytics = {
  menuViews: 1247,
  uniqueVisitors: 892,
  itemClicks: {
    "1": 156,
    "2": 134,
    "3": 98,
    "4": 87,
    "5": 76,
    "6": 65,
    "7": 54,
  },
  categoryViews: {
    "1": 423,
    "2": 312,
    "3": 267,
    "4": 245,
  },
  deviceBreakdown: {
    mobile: 934,
    desktop: 213,
    tablet: 100,
  },
};

const mockItems = [
  { id: "1", name: "Adobo Rice Bowl", clicks: 156 },
  { id: "2", name: "Sinigang na Baboy", clicks: 134 },
  { id: "3", name: "Crispy Pata", clicks: 98 },
  { id: "4", name: "Kare-Kare", clicks: 87 },
  { id: "5", name: "Lechon Kawali", clicks: 76 },
  { id: "6", name: "Sisig", clicks: 65 },
  { id: "7", name: "Pancit Canton", clicks: 54 },
];

const mockCategories = [
  { id: "1", name: "Main Dishes", views: 423 },
  { id: "2", name: "Appetizers", views: 312 },
  { id: "3", name: "Desserts", views: 267 },
  { id: "4", name: "Beverages", views: 245 },
];

const mockDateRangeData = [
  { date: "2026-05-01", menuViews: 145, uniqueVisitors: 98, itemClicks: 234 },
  { date: "2026-05-02", menuViews: 167, uniqueVisitors: 112, itemClicks: 289 },
  { date: "2026-05-03", menuViews: 189, uniqueVisitors: 134, itemClicks: 312 },
  { date: "2026-05-04", menuViews: 156, uniqueVisitors: 107, itemClicks: 267 },
  { date: "2026-05-05", menuViews: 201, uniqueVisitors: 145, itemClicks: 356 },
  { date: "2026-05-06", menuViews: 178, uniqueVisitors: 121, itemClicks: 298 },
  { date: "2026-05-07", menuViews: 211, uniqueVisitors: 175, itemClicks: 401 },
];

const mockHourlyData = [
  { hour: 0, views: 5 },
  { hour: 1, views: 2 },
  { hour: 2, views: 1 },
  { hour: 3, views: 0 },
  { hour: 4, views: 0 },
  { hour: 5, views: 3 },
  { hour: 6, views: 12 },
  { hour: 7, views: 28 },
  { hour: 8, views: 45 },
  { hour: 9, views: 34 },
  { hour: 10, views: 29 },
  { hour: 11, views: 52 },
  { hour: 12, views: 78 },
  { hour: 13, views: 65 },
  { hour: 14, views: 43 },
  { hour: 15, views: 38 },
  { hour: 16, views: 41 },
  { hour: 17, views: 56 },
  { hour: 18, views: 89 },
  { hour: 19, views: 102 },
  { hour: 20, views: 87 },
  { hour: 21, views: 64 },
  { hour: 22, views: 42 },
  { hour: 23, views: 18 },
];

export default function DemoAnalyticsPage() {
  const [selectedRange, setSelectedRange] = useState<DateRange>("7");
  const [helpDialog, setHelpDialog] = useState<{
    open: boolean;
    title: string;
    content: string;
  }>({ open: false, title: "", content: "" });

  const totalClicks = Object.values(mockAnalytics.itemClicks).reduce(
    (a, b) => a + b,
    0,
  );

  const topItems = mockItems
    .map((item) => ({
      ...item,
      clicks: mockAnalytics.itemClicks[item.id as keyof typeof mockAnalytics.itemClicks] || 0,
    }))
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 5);

  const categoryData = mockCategories
    .map((cat) => ({
      name: cat.name,
      views: mockAnalytics.categoryViews?.[cat.id as keyof typeof mockAnalytics.categoryViews] || 0,
    }))
    .filter((c) => c.views > 0);

  const deviceData = [
    { name: "Mobile", value: mockAnalytics.deviceBreakdown?.mobile || 0 },
    { name: "Desktop", value: mockAnalytics.deviceBreakdown?.desktop || 0 },
    { name: "Tablet", value: mockAnalytics.deviceBreakdown?.tablet || 0 },
  ].filter((d) => d.value > 0);

  const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981"];

  const renderPieLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        style={{ fontSize: 11, fontWeight: 600 }}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  const heatmapData = Array.from({ length: 24 }, (_, i) => {
    const hourData = mockHourlyData.find((h) => h.hour === i);
    return {
      hour: `${i.toString().padStart(2, "0")}:00`,
      views: hourData?.views || 0,
    };
  });

  const handleExport = () => {
    const exportData = mockDateRangeData.map((d) => ({
      Date: d.date,
      "Menu Views": d.menuViews,
      "Unique Visitors": d.uniqueVisitors,
      "Item Clicks": d.itemClicks,
    }));
    exportToCSV(exportData, `analytics-demo-${selectedRange}days.csv`);
  };

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-zinc-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-blue-900 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-200">
            <p className="text-sm font-medium">
              📊 Demo Mode - This is sample data to showcase analytics features
            </p>
          </div>

          <div className="flex flex-col gap-6 text-zinc-900 dark:text-zinc-100">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="mb-4 md:mb-0">
                  <h1 className="text-xl font-bold">Analytics</h1>
                  <p className="mt-1 text-sm text-zinc-500">
                    Comprehensive insights into your menu performance.
                  </p>
                </div>
                <div className="flex md:flex-col flex-row gap-2">
                  <button
                    onClick={handleExport}
                    className="flex items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
                  >
                    <Download size={16} />
                    Export <span className="hidden md:inline">CSV</span>
                  </button>
                  <div className="flex gap-1 rounded-lg border border-zinc-200 p-1 dark:border-zinc-700">
                    <button
                      onClick={() => setSelectedRange("today")}
                      className={`rounded px-3 py-1 text-sm font-medium transition ${
                        selectedRange === "today"
                          ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                          : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
                      }`}
                    >
                      Today
                    </button>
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
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                    <Eye size={20} className="text-blue-700 dark:text-blue-300" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <p className="text-xs font-medium uppercase text-zinc-400">
                        Menu Views
                      </p>
                      <button
                        onClick={() =>
                          setHelpDialog({
                            open: true,
                            title: "Menu Views",
                            content: `Total number of times your menu has been viewed.
                        • Each menu visit = 1 view
                        • Includes repeated views from the same device`,
                          })
                        }
                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                      >
                        <HelpCircle size={12} />
                      </button>
                    </div>
                    <p className="text-2xl font-bold">
                      {mockAnalytics.menuViews.toLocaleString()}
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
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <p className="text-xs font-medium uppercase text-zinc-400">
                        Unique Visitors
                      </p>
                      <button
                        onClick={() =>
                          setHelpDialog({
                            open: true,
                            title: "Unique Visitors",
                            content: `Number of unique devices that viewed your menu.
                          • Each device counted only once
                          • Tracked via browser device ID`,
                          })
                        }
                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                      >
                        <HelpCircle size={12} />
                      </button>
                    </div>
                    <p className="text-2xl font-bold">
                      {(mockAnalytics.uniqueVisitors || 0).toLocaleString()}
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
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <p className="text-xs font-medium uppercase text-zinc-400">
                        Item Clicks
                      </p>
                      <button
                        onClick={() =>
                          setHelpDialog({
                            open: true,
                            title: "Item Clicks",
                            content:
                              "Total clicks on menu items across all categories.",
                          })
                        }
                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                      >
                        <HelpCircle size={12} />
                      </button>
                    </div>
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
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <p className="text-xs font-medium uppercase text-zinc-400">
                        Mobile Users
                      </p>
                      <button
                        onClick={() =>
                          setHelpDialog({
                            open: true,
                            title: "Mobile Users",
                            content: `Number of visitors using mobile devices to view your menu.
                          • Includes repeated views from the same device
                          `,
                          })
                        }
                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                      >
                        <HelpCircle size={12} />
                      </button>
                    </div>
                    <p className="text-2xl font-bold">
                      {(
                        mockAnalytics.deviceBreakdown?.mobile || 0
                      ).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp size={18} />
                  <h2 className="font-semibold">Menu Views Over Time</h2>
                  <button
                    onClick={() =>
                      setHelpDialog({
                        open: true,
                        title: "Menu Views Over Time",
                        content:
                          "Track menu performance over your selected time period.\n\n📊 Chart Elements:\n• Blue line = Total menu views\n• Purple line = Unique visitors",
                      })
                    }
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                  >
                    <HelpCircle size={14} />
                  </button>
                </div>
                <div style={{ paddingTop: "10px", paddingBottom: "10px" }}>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={mockDateRangeData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 12 }}
                        stroke="#9ca3af"
                      />
                      <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                      <RechartsTooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          color: "#000",
                        }}
                      />
                      <Legend />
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
                          style={{ fontSize: 10, fill: "#6366f1" }}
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
                          style={{ fontSize: 10, fill: "#8b5cf6" }}
                        />
                      </Line>
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp size={18} />
                  <h2 className="font-semibold">Popular Items</h2>
                  <button
                    onClick={() =>
                      setHelpDialog({
                        open: true,
                        title: "Popular Items",
                        content:
                          "Your top 5 most-clicked menu items.\n\n📊 Chart Elements:\n• Bar length = number of clicks\n• Numbers show click count",
                      })
                    }
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                  >
                    <HelpCircle size={14} />
                  </button>
                </div>
                <div style={{ paddingTop: "10px", paddingBottom: "10px" }}>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                      data={topItems.slice(0, 5)}
                      layout="vertical"
                      margin={{ right: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis
                        type="number"
                        tick={{ fontSize: 12 }}
                        stroke="#9ca3af"
                      />
                      <YAxis
                        dataKey="name"
                        type="category"
                        width={120}
                        tick={{ fontSize: 11 }}
                        stroke="#9ca3af"
                      />
                      <RechartsTooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar dataKey="clicks" fill="#6366f1" radius={[0, 8, 8, 0]}>
                        <LabelList
                          dataKey="clicks"
                          position="right"
                          style={{
                            fontSize: 11,
                            fill: "#6366f1",
                            fontWeight: 600,
                          }}
                        />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
                <div className="mb-4 flex items-center gap-2">
                  <Smartphone size={18} />
                  <h2 className="font-semibold">Device Breakdown</h2>
                  <button
                    onClick={() =>
                      setHelpDialog({
                        open: true,
                        title: "Device Breakdown",
                        content:
                          "Distribution of devices used to view your menu.\n\n📊 Chart Elements:\n• Pie slices = device type percentage\n• Right panel = counts and percentages",
                      })
                    }
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                  >
                    <HelpCircle size={14} />
                  </button>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-full md:w-1/2">
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={deviceData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={renderPieLabel}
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
                        <RechartsTooltip
                          contentStyle={{
                            backgroundColor: "#fff",
                            border: "1px solid #e5e7eb",
                            borderRadius: "8px",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="w-full md:w-1/2 space-y-3">
                    {deviceData.map((device, index) => (
                      <div
                        key={device.name}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="h-4 w-4 rounded"
                            style={{
                              backgroundColor: COLORS[index % COLORS.length],
                            }}
                          />
                          <span className="text-sm font-medium">
                            {device.name}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">
                            {device.value.toLocaleString()}
                          </div>
                          <div className="text-xs text-zinc-500">
                            {(
                              (device.value /
                                deviceData.reduce((sum, d) => sum + d.value, 0)) *
                              100
                            ).toFixed(1)}
                            %
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp size={18} />
                  <h2 className="font-semibold">Category Performance</h2>
                  <button
                    onClick={() =>
                      setHelpDialog({
                        open: true,
                        title: "Category Performance",
                        content:
                          "Which menu categories get the most customer attention.\n\n📊 Chart Elements:\n• Pie slices = category view percentage\n• Right panel = view counts",
                      })
                    }
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                  >
                    <HelpCircle size={14} />
                  </button>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-full md:w-1/2">
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={renderPieLabel}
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
                        <RechartsTooltip
                          contentStyle={{
                            backgroundColor: "#fff",
                            border: "1px solid #e5e7eb",
                            borderRadius: "8px",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="w-full md:w-1/2 space-y-3">
                    {categoryData.map((category, index) => (
                      <div
                        key={category.name}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="h-4 w-4 rounded"
                            style={{
                              backgroundColor: COLORS[index % COLORS.length],
                            }}
                          />
                          <span className="text-sm font-medium">
                            {category.name}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">
                            {category.views.toLocaleString()}
                          </div>
                          <div className="text-xs text-zinc-500">
                            {(
                              (category.views /
                                categoryData.reduce(
                                  (sum, c) => sum + c.views,
                                  0,
                                )) *
                              100
                            ).toFixed(1)}
                            %
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
              <div className="mb-4 flex items-center gap-2">
                <Calendar size={18} />
                <h2 className="font-semibold">Peak Viewing Hours (Today)</h2>
                <button
                  onClick={() =>
                    setHelpDialog({
                      open: true,
                      title: "Peak Viewing Hours",
                      content:
                        "Hourly menu view distribution for today.\n\n📊 Chart Elements:\n• Each bar = one hour (24-hour format)\n• Bar height + number = view count",
                    })
                  }
                  className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                >
                  <HelpCircle size={14} />
                </button>
              </div>
              <div style={{ paddingTop: "10px", paddingBottom: "10px" }}>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={heatmapData} margin={{ top: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="hour"
                      tick={{ fontSize: 10 }}
                      stroke="#9ca3af"
                    />
                    <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                    <RechartsTooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="views" fill="#10b981" radius={[8, 8, 0, 0]}>
                      <LabelList
                        dataKey="views"
                        position="top"
                        style={{ fontSize: 10, fill: "#10b981", fontWeight: 600 }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
              <div className="mb-4 flex items-center gap-2">
                <TrendingUp size={18} />
                <h2 className="font-semibold">Top Items</h2>
              </div>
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
            </div>
          </div>
        </div>
      </div>

      <Dialog
        open={helpDialog.open}
        onOpenChange={(open) => setHelpDialog({ ...helpDialog, open })}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{helpDialog.title}</DialogTitle>
            <DialogDescription className="text-sm leading-relaxed pt-2 whitespace-pre-line">
              {helpDialog.content}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  );
}
