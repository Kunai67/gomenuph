'use client';

import { use, useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, QrCode, RotateCcw } from 'lucide-react';
import { supabaseStore } from '../../../lib/supabase-store';

export default function QRPage({ params }: { params: Promise<{ venueId: string }> }) {
  const { venueId } = use(params);
  
  const [menuUrl, setMenuUrl] = useState('');
  const [qrSize, setQrSize] = useState(256);
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVenueSlug = async () => {
      try {
        const slug = await supabaseStore.getVenueSlug(venueId);
        if (!slug) {
          setError('Venue slug not found');
          setLoading(false);
          return;
        }
        if (typeof window !== 'undefined') {
          const url = new URL(`/menu/${slug}`, window.location.origin).toString();
          setMenuUrl(url);
        }
        setLoading(false);
      } catch (err) {
        setError('Failed to load venue');
        console.error(err);
        setLoading(false);
      }
    };
    fetchVenueSlug();
  }, [venueId]);

  const downloadQR = () => {
    const svg = document.getElementById('qr-code')?.querySelector('svg');
    if (!svg) return;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svg);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cafe-menu-qr.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const presets = [
    { label: 'Classic', fg: '#000000', bg: '#ffffff' },
    { label: 'Warm', fg: '#78350f', bg: '#fffbeb' },
    { label: 'Modern', fg: '#18181b', bg: '#fafafa' },
    { label: 'Mint', fg: '#064e3b', bg: '#ecfdf5' },
  ];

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

  return (
    <div className="flex flex-col gap-6 text-zinc-900 dark:text-zinc-100">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h1 className="text-xl font-bold">QR Code</h1>
        <p className="mt-1 text-sm text-zinc-500">Generate a QR code linking to your public menu.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <label className="text-xs font-medium uppercase text-zinc-400">Menu URL</label>
          <input
            value={menuUrl}
            readOnly
            className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
          />

          <div className="mt-4">
            <label className="text-xs font-medium uppercase text-zinc-400">Size (px)</label>
            <input
              type="range"
              min="128"
              max="512"
              step="16"
              value={qrSize}
              onChange={(e) => setQrSize(Number(e.target.value))}
              className="mt-2 w-full"
            />
            <p className="mt-1 text-sm text-zinc-500">{qrSize}px</p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">Foreground</label>
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-zinc-200 dark:border-zinc-600"
              />
            </div>
            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">Background</label>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-zinc-200 dark:border-zinc-600"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="text-xs font-medium uppercase text-zinc-400">Presets</label>
            <div className="mt-2 flex gap-2">
              {presets.map((p) => (
                <button
                  key={p.label}
                  onClick={() => {
                    setFgColor(p.fg);
                    setBgColor(p.bg);
                  }}
                  className="rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-700"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              setQrSize(256);
              setFgColor('#000000');
              setBgColor('#ffffff');
            }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div
            id="qr-code"
            className="rounded-xl p-4"
            style={{ backgroundColor: bgColor }}
          >
            <QRCodeSVG
              value={menuUrl}
              size={qrSize}
              fgColor={fgColor}
              bgColor={bgColor}
              level="H"
              includeMargin={false}
            />
          </div>
          <button
            onClick={downloadQR}
            className="mt-6 flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
          >
            <Download size={16} /> Download SVG
          </button>
        </div>
      </div>
    </div>
  );
}
