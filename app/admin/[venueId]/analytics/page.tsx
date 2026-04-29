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
  Label,
  LabelList,
} from "recharts";
import { formatDateForRange, exportToCSV } from "../../../lib/analytics-utils";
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
  const [helpDialog, setHelpDialog] = useState<{
    open: boolean;
    title: string;
    content: string;
  }>({ open: false, title: "", content: "" });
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
          supabaseStore.getAnalytics(venueId, startDate, today),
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

  const renderPieLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
    name,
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
    <TooltipProvider>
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
                        content:
                          "Total number of times your menu has been viewed. This metric helps you understand overall traffic to your digital menu. Each time a customer opens your menu, it counts as a view. This is useful for tracking how many people are discovering your offerings and can help you identify peak times or successful marketing campaigns.",
                      })
                    }
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                  >
                    <HelpCircle size={12} />
                  </button>
                </div>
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
                        content:
                          "Number of distinct devices that have accessed your menu. Each device is counted only once, regardless of how many times they visit. This metric is tracked using a persistent device ID stored in the browser, providing accurate counts even when multiple customers use the same WiFi network (like in a café). This helps you understand your true customer base size and measure the effectiveness of customer acquisition efforts.",
                      })
                    }
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                  >
                    <HelpCircle size={12} />
                  </button>
                </div>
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
                          "Total clicks on menu items. High engagement indicates customers are exploring your offerings in detail. When customers click on an item, they're showing interest in learning more about it. This metric helps you understand which items are attracting attention and can guide decisions about menu layout, item descriptions, and pricing strategies.",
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
                        content:
                          "Number of visitors using mobile devices. Most restaurant customers view menus on their phones, especially when dining in. This metric is crucial because it tells you how to prioritize your menu design. If most of your traffic is mobile, ensure your menu is optimized for smaller screens with easy-to-read text and touch-friendly buttons.",
                      })
                    }
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                  >
                    <HelpCircle size={12} />
                  </button>
                </div>
                <p className="text-2xl font-bold">
                  {(analytics.deviceBreakdown?.mobile || 0).toLocaleString()}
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
                      "This line chart shows how your menu views and unique visitors have changed over the selected time period. The blue line represents total views, while the purple line shows unique visitors. Use this to identify trends, spot growth patterns, and see how marketing efforts or seasonal changes affect your traffic. Comparing views to unique visitors helps you understand if you're getting repeat customers or new visitors.",
                  })
                }
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
              >
                <HelpCircle size={14} />
              </button>
            </div>
            {dateRangeData.length === 0 ? (
              <p className="text-sm text-zinc-400">No data yet.</p>
            ) : (
              <div style={{ paddingTop: "10px", paddingBottom: "10px" }}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={dateRangeData}>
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
            )}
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
                      "This horizontal bar chart displays your top 5 most-clicked menu items. The length of each bar and the number shown represent how many times customers clicked on that item to view details. Popular items indicate customer interest and can help you decide which items to feature, promote, or keep well-stocked. Consider highlighting these items in your menu layout or using them in marketing materials.",
                  })
                }
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
              >
                <HelpCircle size={14} />
              </button>
            </div>
            {topItems.length === 0 ? (
              <p className="text-sm text-zinc-400">No data yet.</p>
            ) : (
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
            )}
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
                      "This pie chart shows the distribution of devices your customers use to view your menu. The percentages displayed on each slice indicate the proportion of mobile, desktop, and tablet users. This information is crucial for optimizing your menu design - if most users are on mobile, ensure your menu is mobile-friendly with large touch targets and readable text. The legend on the right shows exact numbers for each device type.",
                  })
                }
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
              >
                <HelpCircle size={14} />
              </button>
            </div>
            {deviceData.length === 0 ? (
              <p className="text-sm text-zinc-400">No data yet.</p>
            ) : (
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
            )}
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
                      "This pie chart breaks down which menu categories are getting the most attention from customers. Each slice represents a category (e.g., Appetizers, Main Courses, Desserts) with percentages showing their share of total views. Use this data to understand customer preferences and organize your menu accordingly. Categories with higher engagement might deserve more prominent placement or expanded offerings.",
                  })
                }
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
              >
                <HelpCircle size={14} />
              </button>
            </div>
            {categoryData.length === 0 ? (
              <p className="text-sm text-zinc-400">No data yet.</p>
            ) : (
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
            )}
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
                    "This bar chart shows which hours of the day your menu gets the most views, based on today's data. Each bar represents an hour (in 24-hour format), with the height and number indicating view count. Identifying peak hours helps you understand when customers are most active - perhaps during lunch (11-14) or dinner (18-21) times. Use this information to time promotions, ensure adequate staffing, or schedule menu updates during off-peak hours.",
                })
              }
              className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
            >
              <HelpCircle size={14} />
            </button>
          </div>
          {heatmapData.every((d) => d.views === 0) ? (
            <p className="text-sm text-zinc-400">No data yet for today.</p>
          ) : (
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

      <Dialog
        open={helpDialog.open}
        onOpenChange={(open) => setHelpDialog({ ...helpDialog, open })}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{helpDialog.title}</DialogTitle>
            <DialogDescription className="text-sm leading-relaxed pt-2">
              {helpDialog.content}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  );
}
