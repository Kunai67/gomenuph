"use client";

import { useEffect, useState } from "react";
import { DemoStorage } from "../../lib/demo-storage";
import { Save, Upload, X } from "lucide-react";

export default function DemoSettingsPage() {
  const [venue, setVenue] = useState(DemoStorage.getVenue());
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setVenue(DemoStorage.getVenue());
  }, []);

  const handleSave = () => {
    setSaving(true);
    DemoStorage.updateVenue(venue);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setSaving(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-6 text-zinc-900 dark:text-zinc-100">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h1 className="text-xl font-bold">Venue Settings</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Manage your venue details and settings.
        </p>
      </div>

      {saved && (
        <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-900 dark:border-green-800 dark:bg-green-900/20 dark:text-green-200">
          Settings saved successfully!
        </div>
      )}

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h2 className="mb-4 font-semibold">Cafe Logo</h2>
        <p className="mb-4 text-sm text-zinc-500">
          Upload your cafe logo. This will be used as a fallback image for menu items without photos.
        </p>

        <div className="flex flex-col gap-4">
          {venue.logoUrl ? (
            <div className="flex items-start gap-4">
              <img
                src={venue.logoUrl}
                alt="Cafe logo"
                className="h-32 w-32 rounded-lg object-cover border border-zinc-200 dark:border-zinc-700 bg-transparent"
              />
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setVenue({ ...venue, logoUrl: null })}
                  className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
                >
                  <X size={16} />
                  Remove Logo
                </button>
              </div>
            </div>
          ) : (
            <div className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 p-8 hover:border-zinc-300 dark:border-zinc-700 dark:hover:border-zinc-600">
              <Upload size={32} className="mb-2 text-zinc-400" />
              <span className="text-sm font-medium">
                Click to upload logo
              </span>
              <span className="mt-1 text-xs text-zinc-500">
                PNG, JPG, WebP or GIF (max 5MB)
              </span>
              <p className="mt-2 text-xs text-zinc-400">
                (Demo mode: Logo upload disabled)
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h2 className="mb-4 font-semibold">Menu Customization</h2>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-medium uppercase text-zinc-400">
              Cafe/Restaurant Name
            </label>
            <input
              type="text"
              value={venue.name}
              onChange={(e) => setVenue({ ...venue, name: e.target.value })}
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
              value={venue.description || ""}
              onChange={(e) => setVenue({ ...venue, description: e.target.value })}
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
              value={venue.currency}
              onChange={(e) => setVenue({ ...venue, currency: e.target.value })}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              placeholder="₱"
            />
          </div>

          <div>
            <label className="text-xs font-medium uppercase text-zinc-400">
              Template
            </label>
            <select
              value={venue.template}
              onChange={(e) => setVenue({ ...venue, template: e.target.value })}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
            >
              <option value="Template1">Template 1</option>
              <option value="Template2">Template 2</option>
              <option value="Template3">Template 3</option>
              <option value="Template4">Template 4</option>
              <option value="Template5">Template 5</option>
              <option value="Template6">Template 6</option>
              <option value="Template7">Template 7</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-medium uppercase text-zinc-400">
              Font Family
            </label>
            <select
              value={venue.customization.fontFamily || "Inter"}
              onChange={(e) =>
                setVenue({
                  ...venue,
                  customization: {
                    ...venue.customization,
                    fontFamily: e.target.value,
                  },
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

          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
          >
            <Save size={16} />
            {saving ? "Saving..." : "Save Menu Settings"}
          </button>
        </div>
      </div>
    </div>
  );
}
