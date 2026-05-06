"use client";

import { useState, useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Upload, X } from "lucide-react";

export default function QRCodeSnippet() {
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogoUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogoUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-zinc-50 rounded-xl border border-zinc-200">
      <div
        className="relative p-8 rounded-lg shadow-md transition-colors duration-300"
        style={{ backgroundColor: bgColor }}
      >
        <QRCodeSVG
          value="https://gomenu.ph"
          size={180}
          fgColor={fgColor}
          bgColor={bgColor}
          level="H"
          includeMargin={false}
          imageSettings={
            logoUrl
              ? {
                  src: logoUrl,
                  height: 36,
                  width: 36,
                  excavate: true,
                }
              : undefined
          }
        />
      </div>

      <div className="flex flex-col gap-3 w-full max-w-xs">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="foreground" className="text-xs font-medium text-zinc-700">
              Foreground
            </label>
            <input
              id="foreground"
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="h-10 w-full rounded border border-zinc-300 cursor-pointer"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="background" className="text-xs font-medium text-zinc-700">
              Background
            </label>
            <input
              id="background"
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-10 w-full rounded border border-zinc-300 cursor-pointer"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-zinc-700">
            Logo (Optional)
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
          {logoUrl ? (
            <div className="flex items-center gap-2">
              <div className="relative h-12 w-12 overflow-hidden rounded border border-zinc-300">
                <img
                  src={logoUrl}
                  alt="Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <button
                onClick={removeLogo}
                className="flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded hover:bg-red-100 transition"
              >
                <X size={14} />
                Remove
              </button>
            </div>
          ) : (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-300 rounded hover:bg-zinc-50 transition"
            >
              <Upload size={16} />
              Upload Logo
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
