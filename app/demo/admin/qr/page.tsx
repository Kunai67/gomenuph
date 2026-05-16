"use client";

import { useEffect, useState, useRef } from "react";
import { DemoStorage } from "../../lib/demo-storage";
import { QRCodeSVG } from "qrcode.react";
import { Download, Copy, Check } from "lucide-react";

export default function DemoQRPage() {
  const [venue, setVenue] = useState(DemoStorage.getVenue());
  const [qrColor, setQrColor] = useState("#1a472a");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [copied, setCopied] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVenue(DemoStorage.getVenue());
  }, []);

  const menuUrl = `https://gomenu.ph/menu/${venue.slug}`;

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(menuUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const svg = qrRef.current?.querySelector("svg");
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    canvas.width = 1000;
    canvas.height = 1000;

    img.onload = () => {
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `${venue.slug}-qr-code.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div className="flex flex-col gap-6 text-zinc-900 dark:text-zinc-100">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h1 className="text-xl font-bold">QR Code</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Generate a QR code linking to your public menu.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium uppercase text-zinc-400">
                  Foreground
                </label>
                <input
                  type="color"
                  value={qrColor}
                  onChange={(e) => setQrColor(e.target.value)}
                  className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-zinc-200 dark:border-zinc-600"
                />
              </div>
              <div>
                <label className="text-xs font-medium uppercase text-zinc-400">
                  Background
                </label>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-zinc-200 dark:border-zinc-600"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Download Options
            </h3>
            <div className="mt-4 space-y-2">
              <button
                onClick={handleDownload}
                className="flex w-full items-center gap-3 rounded-lg border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                <Download size={18} />
                <div className="flex-1 text-left">
                  <div className="font-semibold">PNG Format</div>
                  <div className="text-xs text-zinc-500">
                    High quality raster image
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Preview
          </h3>
          <div
            ref={qrRef}
            className="relative rounded-xl p-6"
            style={{ backgroundColor: bgColor }}
          >
            <QRCodeSVG
              value={menuUrl}
              size={256}
              fgColor={qrColor}
              bgColor={bgColor}
              level="H"
              includeMargin={false}
              imageSettings={
                venue.logoUrl
                  ? {
                      src: venue.logoUrl,
                      height: 256 * 0.2,
                      width: 256 * 0.2,
                      excavate: true,
                    }
                  : undefined
              }
            />
          </div>
          <p className="mt-4 max-w-xs text-center text-xs text-zinc-500">
            Customers can scan this QR code to access your menu instantly
          </p>
        </div>
      </div>
    </div>
  );
}
