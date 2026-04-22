'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '../lib/supabase/client';
import { Trash2, Plus, ExternalLink, Building2 } from 'lucide-react';

interface Venue {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  created_at: string;
}

export default function AdminPage() {
  const router = useRouter();
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchVenues();
  }, []);

  const fetchVenues = async () => {
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/auth/login');
        return;
      }

      const { data, error: fetchError } = await supabase
        .from('venues')
        .select('id, name, slug, tagline, created_at')
        .eq('owner_id', user.id)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      if (!data || data.length === 0) {
        router.push('/admin/venue/create');
        return;
      }

      setVenues(data);
      setLoading(false);
    } catch (err: any) {
      setError(err.message || 'Failed to load venues');
      setLoading(false);
    }
  };

  const handleDelete = async (venueId: string, venueName: string) => {
    if (!confirm(`Are you sure you want to delete "${venueName}"? This will delete all menu items, categories, and analytics. This action cannot be undone.`)) {
      return;
    }

    setDeletingId(venueId);
    try {
      const supabase = createClient();
      const { error: deleteError } = await supabase
        .from('venues')
        .delete()
        .eq('id', venueId);

      if (deleteError) throw deleteError;

      const remainingVenues = venues.filter(v => v.id !== venueId);
      setVenues(remainingVenues);
      
      if (remainingVenues.length === 0) {
        router.push('/admin/venue/create');
      }
    } catch (err: any) {
      alert(`Failed to delete venue: ${err.message}`);
    } finally {
      setDeletingId(null);
    }
  };

  const handleSelectVenue = (venueId: string) => {
    router.push(`/admin/${venueId}/dashboard`);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-900">
        <p className="text-zinc-500">Loading venues...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-zinc-900">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900 dark:border-red-800 dark:bg-red-900/20 dark:text-red-200">
          <h2 className="font-semibold">Error</h2>
          <p className="mt-1 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-12 dark:bg-zinc-900">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">My Venues</h1>
            <p className="mt-2 text-sm text-zinc-500">Select a venue to manage</p>
          </div>
          <button
            onClick={() => router.push('/admin/venue/create')}
            className="flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
          >
            <Plus size={16} />
            New Venue
          </button>
        </div>

        <div className="grid gap-4">
          {venues.map((venue) => (
            <div
              key={venue.id}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-zinc-700 dark:bg-zinc-800"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {venue.name}
                  </h3>
                  {venue.tagline && (
                    <p className="mt-1 text-sm text-zinc-500">{venue.tagline}</p>
                  )}
                  <div className="mt-3 flex items-center gap-4 text-xs text-zinc-400">
                    <span>/{venue.slug}</span>
                    <span>•</span>
                    <span>Created {new Date(venue.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.open(`/menu/${venue.slug}`, '_blank')}
                    className="rounded-lg border border-zinc-200 p-2 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
                    title="View public menu"
                  >
                    <ExternalLink size={16} />
                  </button>
                  <button
                    onClick={() => handleSelectVenue(venue.id)}
                    className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
                  >
                    Manage
                  </button>
                  <button
                    onClick={() => handleDelete(venue.id, venue.name)}
                    disabled={deletingId === venue.id}
                    className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
                    title="Delete venue"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
