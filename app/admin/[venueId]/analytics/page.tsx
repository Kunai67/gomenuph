'use client';

import { use, useEffect, useState } from 'react';
import { supabaseStore } from '../../../lib/supabase-store';
import { Analytics, MenuItem } from '../../../lib/types';
import { Eye, MousePointer, TrendingUp } from 'lucide-react';

export default function AnalyticsPage({ params }: { params: Promise<{ venueId: string }> }) {
  const { venueId } = use(params);
  
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [analyticsData, itemsData] = await Promise.all([
          supabaseStore.getAnalytics(venueId),
          supabaseStore.getItems(venueId),
        ]);
        setAnalytics(analyticsData);
        setItems(itemsData);
        setLoading(false);
      } catch (err) {
        setError('Failed to load analytics');
        console.error(err);
        setLoading(false);
      }
    };
    fetchData();
  }, [venueId]);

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

  const totalClicks = Object.values(analytics.itemClicks).reduce((a, b) => a + b, 0);

  const topItems = items
    .map((item) => ({ ...item, clicks: analytics.itemClicks[item.id] || 0 }))
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-6 text-zinc-900 dark:text-zinc-100">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h1 className="text-xl font-bold">Analytics</h1>
        <p className="mt-1 text-sm text-zinc-500">Menu views and item engagement.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-700">
              <Eye size={20} className="text-zinc-700 dark:text-zinc-300" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-zinc-400">Menu Views</p>
              <p className="text-2xl font-bold">{analytics.menuViews.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-700">
              <MousePointer size={20} className="text-zinc-700 dark:text-zinc-300" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-zinc-400">Item Clicks</p>
              <p className="text-2xl font-bold">{totalClicks.toLocaleString()}</p>
            </div>
          </div>
        </div>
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
              <div key={item.id} className="flex items-center justify-between rounded-lg bg-zinc-50 px-4 py-3 dark:bg-zinc-700">
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-200 text-xs font-bold text-zinc-700 dark:bg-zinc-600 dark:text-zinc-200">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-zinc-400">{item.clicks} clicks</p>
                  </div>
                </div>
                <div className="h-2 w-32 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-600">
                  <div
                    className="h-full rounded-full bg-zinc-900 dark:bg-white"
                    style={{ width: `${topItems[0].clicks ? (item.clicks / topItems[0].clicks) * 100 : 0}%` }}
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
