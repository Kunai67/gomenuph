"use client";

import { useEffect, useState } from "react";
import { supabaseStore } from "../lib/supabase-store";
// import { QRScanSummary } from "../lib/types";
import { formatDateForRange } from "../lib/analytics-utils";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { TrendingUp, Users, Smartphone, Monitor, Tablet } from "lucide-react";

interface QRAnalyticsProps {
  venueId: string;
}

export default function QRAnalytics({ venueId }: QRAnalyticsProps) {
  const [summary, setSummary] = useState<any[]>([]);
  const [dateRange, setDateRange] = useState<"7" | "30" | "all">("7");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const endDate = new Date().toISOString().split("T")[0];
        const startDate =
          dateRange === "all"
            ? "2020-01-01"
            : formatDateForRange(parseInt(dateRange));

        // const data = await supabaseStore.getQRScanSummary(
        //   venueId,
        //   startDate,
        //   endDate,
        // );
        // setSummary(data);
      } catch (err) {
        console.error("Failed to load QR analytics:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [venueId, dateRange]);

  const totalScans = summary.reduce((sum, day) => sum + day.total_scans, 0);
  const totalUnique = summary.reduce(
    (sum, day) => sum + day.unique_visitors,
    0,
  );
  const totalMobile = summary.reduce((sum, day) => sum + day.mobile_scans, 0);
  const totalDesktop = summary.reduce((sum, day) => sum + day.desktop_scans, 0);
  const totalTablet = summary.reduce((sum, day) => sum + day.tablet_scans, 0);

  const deviceData = [
    { name: "Mobile", value: totalMobile, color: "#3b82f6" },
    { name: "Desktop", value: totalDesktop, color: "#8b5cf6" },
    { name: "Tablet", value: totalTablet, color: "#ec4899" },
  ].filter((d) => d.value > 0);

  const dailyData = summary.map((day) => ({
    date: new Date(day.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    scans: day.total_scans,
    unique: day.unique_visitors,
  }));

  const hourlyData =
    summary.length > 0
      ? Object.entries(summary[summary.length - 1].hourly_breakdown || {})
          .map(([hour, count]) => ({
            hour: `${hour}:00`,
            scans: count,
          }))
          .sort((a, b) => parseInt(a.hour) - parseInt(b.hour))
      : [];

  if (loading) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <div className="flex h-64 items-center justify-center">
          <div className="text-sm text-zinc-500">Loading analytics...</div>
        </div>
      </div>
    );
  }

  if (summary.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
          QR Code Analytics
        </h3>
        <div className="mt-4 flex flex-col items-center justify-center py-12 text-center">
          <TrendingUp size={48} className="mb-4 text-zinc-300" />
          <p className="text-sm text-zinc-500">No QR code scans yet</p>
          <p className="mt-1 text-xs text-zinc-400">
            Share your QR code to start tracking scans
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            QR Code Analytics
          </h3>
          <div className="flex gap-2">
            {(["7", "30", "all"] as const).map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                  dateRange === range
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
                }`}
              >
                {range === "all" ? "All Time" : `${range} Days`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="flex items-center gap-2 text-xs font-medium uppercase text-zinc-400">
              <TrendingUp size={14} />
              Total Scans
            </div>
            <div className="mt-2 text-2xl font-bold">{totalScans}</div>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="flex items-center gap-2 text-xs font-medium uppercase text-zinc-400">
              <Users size={14} />
              Unique Visitors
            </div>
            <div className="mt-2 text-2xl font-bold">{totalUnique}</div>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="flex items-center gap-2 text-xs font-medium uppercase text-zinc-400">
              <Smartphone size={14} />
              Mobile
            </div>
            <div className="mt-2 text-2xl font-bold">{totalMobile}</div>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="flex items-center gap-2 text-xs font-medium uppercase text-zinc-400">
              <Monitor size={14} />
              Desktop
            </div>
            <div className="mt-2 text-2xl font-bold">{totalDesktop}</div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Scans Over Time
          </h4>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#71717a" />
              <YAxis tick={{ fontSize: 12 }} stroke="#71717a" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e4e4e7",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Line
                type="monotone"
                dataKey="scans"
                stroke="#3b82f6"
                strokeWidth={2}
                name="Total Scans"
              />
              <Line
                type="monotone"
                dataKey="unique"
                stroke="#8b5cf6"
                strokeWidth={2}
                name="Unique Visitors"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Device Breakdown
          </h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${((percent || 0) * 100).toFixed(0)}%`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {hourlyData.length > 0 && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Today's Hourly Breakdown
          </h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
              <XAxis dataKey="hour" tick={{ fontSize: 12 }} stroke="#71717a" />
              <YAxis tick={{ fontSize: 12 }} stroke="#71717a" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e4e4e7",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="scans" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
