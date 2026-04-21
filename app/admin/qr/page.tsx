'use client';

import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, QrCode, RotateCcw } from 'lucide-react';

export default function QRPage() {
  const [menuUrl, setMenuUrl] = useState('');
  const [qrSize, setQrSize] = useState(256);
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const url = new URL('/menu', window.location.origin).toString();
      setMenuUrl(url);
    }
  }, []);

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
            onChange={(e) => setMenuUrl(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
          />

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">QR Size</label>
              <input
                type="range"
                min={128}
                max={512}
                step={16}
                value={qrSize}
                onChange={(e) => setQrSize(parseInt(e.target.value))}
                className="mt-2 w-full"
              />
              <p className="mt-1 text-xs text-zinc-400">{qrSize}px</p>
            </div>
            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">Presets</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {presets.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => { setFgColor(p.fg); setBgColor(p.bg); }}
                    className="rounded-lg border border-zinc-200 px-2 py-1 text-xs font-medium hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-700"
                    style={{ color: p.fg, background: p.bg }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">Foreground</label>
              <div className="mt-1 flex items-center gap-2">
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="h-8 w-8 cursor-pointer rounded border border-zinc-200 p-0 dark:border-zinc-600"
                />
                <span className="text-xs text-zinc-500">{fgColor}</span>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">Background</label>
              <div className="mt-1 flex items-center gap-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-8 w-8 cursor-pointer rounded border border-zinc-200 p-0 dark:border-zinc-600"
                />
                <span className="text-xs text-zinc-500">{bgColor}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-2">
            <button
              onClick={downloadQR}
              className="flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
            >
              <Download size={16} /> Download SVG
            </button>
            <button
              onClick={() => { setFgColor('#000000'); setBgColor('#ffffff'); setQrSize(256); }}
              className="flex items-center gap-2 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
            >
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div id="qr-code" className="rounded-lg border border-zinc-100 p-4" style={{ background: bgColor }}>
            {menuUrl ? (
              <QRCodeSVG
                value={menuUrl}
                size={qrSize}
                fgColor={fgColor}
                bgColor={bgColor}
                level="H"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-zinc-400">
                <QrCode size={48} />
                <p className="text-sm">Enter a URL to generate</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
