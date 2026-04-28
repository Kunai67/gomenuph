"use client";

import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../../lib/supabase/client";
import { supabaseStore } from "../../../lib/supabase-store";
import { CafeSettings } from "../../../lib/types";
import { Save, Trash2, Upload, X } from "lucide-react";
import ConfirmDialog from "../../../components/ConfirmDialog";
import { uploadLogo, deleteLogo } from "../../../lib/image-utils";

interface VenueSettings {
  name: string;
  slug: string;
  tagline: string;
  logo_url: string | null;
}

export default function VenueSettingsPage({
  params,
}: {
  params: Promise<{ venueId: string }>;
}) {
  const { venueId } = use(params);
  const router = useRouter();

  const [settings, setSettings] = useState<VenueSettings>({
    name: "",
    slug: "",
    tagline: "",
    logo_url: null,
  });
  const [menuSettings, setMenuSettings] = useState<CafeSettings | null>(null);
  const [originalSlug, setOriginalSlug] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [deletingLogo, setDeletingLogo] = useState(false);

  useEffect(() => {
    const fetchVenue = async () => {
      try {
        const supabase = createClient();
        const { data, error: fetchError } = await supabase
          .from("venues")
          .select("name, slug, tagline, logo_url")
          .eq("id", venueId)
          .single();

        if (fetchError) throw fetchError;

        setSettings({
          name: data.name,
          slug: data.slug,
          tagline: data.tagline || "",
          logo_url: data.logo_url || null,
        });
        setOriginalSlug(data.slug);

        const menuData = await supabaseStore.getSettings(venueId);
        setMenuSettings(menuData);

        setLoading(false);
      } catch (err: any) {
        setError(err.message || "Failed to load venue");
        setLoading(false);
      }
    };
    fetchVenue();
  }, [venueId]);

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const handleNameChange = (value: string) => {
    setSettings((prev) => ({
      ...prev,
      name: value,
      slug:
        prev.slug === generateSlug(prev.name) ? generateSlug(value) : prev.slug,
    }));
  };

  const handleSave = async () => {
    setError(null);
    setSuccess(false);

    if (!settings.name.trim() || !settings.slug.trim()) {
      setError("Name and slug are required");
      return;
    }

    if (!/^[a-z0-9-]+$/.test(settings.slug)) {
      setError("Slug can only contain lowercase letters, numbers, and hyphens");
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();

      // Check if slug is taken by another venue
      if (settings.slug !== originalSlug) {
        const { data: existing } = await supabase
          .from("venues")
          .select("id")
          .eq("slug", settings.slug)
          .neq("id", venueId)
          .single();

        if (existing) {
          setError("This slug is already taken");
          setSaving(false);
          return;
        }
      }

      const { error: updateError } = await supabase
        .from("venues")
        .update({
          name: settings.name.trim(),
          slug: settings.slug.trim(),
          tagline: settings.tagline.trim() || null,
          logo_url: settings.logo_url,
        })
        .eq("id", venueId);

      if (updateError) throw updateError;

      setOriginalSlug(settings.slug);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to save venue");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleteDialog(true);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      const supabase = createClient();
      const { error: deleteError } = await supabase
        .from("venues")
        .delete()
        .eq("id", venueId);

      if (deleteError) throw deleteError;

      router.push("/admin");
    } catch (err: any) {
      setError(err.message || "Failed to delete venue");
      setDeleting(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingLogo(true);
    setError(null);

    try {
      const result = await uploadLogo(venueId, file);
      setSettings((prev) => ({ ...prev, logo_url: result.url }));

      const supabase = createClient();
      await supabase
        .from("venues")
        .update({ logo_url: result.url })
        .eq("id", venueId);

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to upload logo");
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleLogoDelete = async () => {
    if (!settings.logo_url) return;

    setDeletingLogo(true);
    setError(null);

    try {
      const supabase = createClient();
      const path = settings.logo_url.split('/').slice(-2).join('/');
      await deleteLogo(path);

      setSettings((prev) => ({ ...prev, logo_url: null }));
      await supabase
        .from("venues")
        .update({ logo_url: null })
        .eq("id", venueId);

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to delete logo");
    } finally {
      setDeletingLogo(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 text-zinc-900 dark:text-zinc-100">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h1 className="text-xl font-bold">Venue Settings</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Manage your venue details and settings.
        </p>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 dark:border-red-800 dark:bg-red-900/20 dark:text-red-200">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-900 dark:border-green-800 dark:bg-green-900/20 dark:text-green-200">
          Settings saved successfully!
        </div>
      )}

      {/* <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h2 className="mb-4 font-semibold">Basic Information</h2>
        
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-medium uppercase text-zinc-400">Venue Name</label>
            <input
              type="text"
              value={settings.name}
              onChange={(e) => handleNameChange(e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              placeholder="My Awesome Cafe"
            />
          </div>

          <div>
            <label className="text-xs font-medium uppercase text-zinc-400">URL Slug</label>
            <input
              type="text"
              value={settings.slug}
              onChange={(e) => setSettings({ ...settings, slug: e.target.value })}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              placeholder="my-awesome-cafe"
            />
            <p className="mt-1 text-xs text-zinc-400">
              Your menu will be at: {typeof window !== 'undefined' && window.location.origin}/menu/{settings.slug || 'your-slug'}
            </p>
          </div>

          <div>
            <label className="text-xs font-medium uppercase text-zinc-400">Tagline</label>
            <input
              type="text"
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              placeholder="The best coffee in town"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
          >
            <Save size={16} />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div> */}

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h2 className="mb-4 font-semibold">Cafe Logo</h2>
        <p className="mb-4 text-sm text-zinc-500">
          Upload your cafe logo. This will be used as a fallback image for menu items without photos.
        </p>

        <div className="flex flex-col gap-4">
          {settings.logo_url ? (
            <div className="flex items-start gap-4">
              <img
                src={settings.logo_url}
                alt="Cafe logo"
                className="h-32 w-32 rounded-lg object-cover border border-zinc-200 dark:border-zinc-700 bg-transparent"
              />
              <div className="flex flex-col gap-2">
                <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-600">
                  <Upload size={16} />
                  Replace Logo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    disabled={uploadingLogo}
                    className="hidden"
                  />
                </label>
                <button
                  onClick={handleLogoDelete}
                  disabled={deletingLogo}
                  className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:opacity-50 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
                >
                  <X size={16} />
                  {deletingLogo ? "Deleting..." : "Remove Logo"}
                </button>
              </div>
            </div>
          ) : (
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 p-8 hover:border-zinc-300 dark:border-zinc-700 dark:hover:border-zinc-600">
              <Upload size={32} className="mb-2 text-zinc-400" />
              <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {uploadingLogo ? "Uploading..." : "Click to upload logo"}
              </span>
              <span className="mt-1 text-xs text-zinc-500">
                PNG, JPG, WebP or GIF (max 5MB)
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                disabled={uploadingLogo}
                className="hidden"
              />
            </label>
          )}
        </div>
      </div>

      {menuSettings && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <h2 className="mb-4 font-semibold">Menu Customization</h2>

          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">
                Cafe/Restaurant Name
              </label>
              <input
                type="text"
                value={menuSettings.name}
                onChange={(e) =>
                  setMenuSettings({ ...menuSettings, name: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                placeholder="My Awesome Cafe"
              />
            </div>

            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">
                Menu Tagline
              </label>
              <input
                type="text"
                value={menuSettings.tagline}
                onChange={(e) =>
                  setMenuSettings({ ...menuSettings, tagline: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                placeholder="The best coffee in town"
              />
            </div>

            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">
                Currency Symbol
              </label>
              <input
                type="text"
                value={menuSettings.currency}
                onChange={(e) =>
                  setMenuSettings({ ...menuSettings, currency: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                placeholder="₱"
              />
            </div>

            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">
                Template
              </label>
              <select
                value={menuSettings.template}
                onChange={(e) =>
                  setMenuSettings({
                    ...menuSettings,
                    template: e.target.value as any,
                  })
                }
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              >
                <option value="basic">Basic</option>
                <option value="modern">Modern</option>
                <option value="warm">Warm</option>
                <option value="elegant">Elegant</option>
                <option value="vibrant">Vibrant</option>
                <option value="minimalist">Minimalist</option>
                <option value="rustic">Rustic</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">
                Font Family
              </label>
              <select
                value={menuSettings.fontFamily || "Inter"}
                onChange={(e) =>
                  setMenuSettings({
                    ...menuSettings,
                    fontFamily: e.target.value as any,
                  })
                }
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              >
                <option value="Inter">Inter</option>
                <option value="Playfair Display">Playfair Display</option>
                <option value="Roboto">Roboto</option>
                <option value="Lora">Lora</option>
                <option value="Montserrat">Montserrat</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">
                Layout Style
              </label>
              <select
                value={menuSettings.layoutStyle || "list"}
                onChange={(e) =>
                  setMenuSettings({
                    ...menuSettings,
                    layoutStyle: e.target.value as any,
                  })
                }
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              >
                <option value="list">List View</option>
                <option value="grid">Grid View</option>
              </select>
            </div>

            <button
              onClick={async () => {
                setSaving(true);
                setError(null);
                try {
                  await supabaseStore.saveSettings(venueId, menuSettings);
                  setSuccess(true);
                  setTimeout(() => setSuccess(false), 3000);
                } catch (err: any) {
                  setError(err.message || "Failed to save menu settings");
                } finally {
                  setSaving(false);
                }
              }}
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save Menu Settings"}
            </button>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm dark:border-red-800 dark:bg-zinc-800">
        <h2 className="mb-2 font-semibold text-red-900 dark:text-red-200">
          Danger Zone
        </h2>
        <p className="mb-4 text-sm text-zinc-500">
          Once you delete a venue, there is no going back. This will permanently
          delete all menu items, categories, and analytics.
        </p>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:opacity-50 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
        >
          <Trash2 size={16} />
          {deleting ? "Deleting..." : "Delete Venue"}
        </button>
      </div>

      <ConfirmDialog
        open={deleteDialog}
        onClose={() => setDeleteDialog(false)}
        onConfirm={confirmDelete}
        title="Delete Venue"
        description={`Are you sure you want to delete "${settings.name}"? This will delete all menu items, categories, and analytics. This action cannot be undone.`}
        confirmText="Delete"
        variant="destructive"
      />
    </div>
  );
}
