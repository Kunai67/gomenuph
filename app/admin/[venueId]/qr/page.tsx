"use client";

import { use, useState, useEffect, useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Download,
  QrCode,
  RotateCcw,
  Upload,
  X,
  FileImage,
  Printer,
} from "lucide-react";
import { supabaseStore } from "../../../lib/supabase-store";
import { createClient } from "../../../lib/supabase/client";
// import QRAnalytics from "../../../components/QRAnalytics";

export default function QRPage({
  params,
}: {
  params: Promise<{ venueId: string }>;
}) {
  const { venueId } = use(params);

  const [venueName, setVenueName] = useState("");
  const [venueSlug, setVenueSlug] = useState("");
  const [cafeLogo, setCafeLogo] = useState<string | null>(null);
  const [qrSize, setQrSize] = useState(256);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [usingCafeLogo, setUsingCafeLogo] = useState(false);
  const [logoBgColor, setLogoBgColor] = useState("#ffffff");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"settings" | "analytics">(
    "settings",
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const qrRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchVenueData = async () => {
      try {
        const supabase = createClient();
        const { data, error: fetchError } = await supabase
          .from("venues")
          .select("slug, name, logo_url")
          .eq("id", venueId)
          .single();

        if (fetchError) throw fetchError;
        if (!data?.slug) {
          setError("Venue slug not found");
          setLoading(false);
          return;
        }

        setVenueName(data.name);
        setVenueSlug(data.slug);
        setCafeLogo(data.logo_url);
        setLoading(false);
      } catch (err) {
        setError("Failed to load venue");
        console.error(err);
        setLoading(false);
      }
    };
    fetchVenueData();
  }, [venueId]);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Logo must be less than 2MB");
      return;
    }

    setLogoFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setLogoUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeLogo = () => {
    setLogoUrl(null);
    setLogoFile(null);
    setUsingCafeLogo(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const useCafeLogo = () => {
    if (cafeLogo) {
      setLogoUrl(cafeLogo);
      setUsingCafeLogo(true);
      setLogoFile(null);
    }
  };

  const downloadSVG = async () => {
    if (!qrRef.current) return;
    const svg = qrRef.current.querySelector("svg");
    if (!svg) return;

    if (!logoUrl) {
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(svg);
      const blob = new Blob([svgString], {
        type: "image/svg+xml;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${venueName.toLowerCase().replace(/\s+/g, "-")}-qr.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      return;
    }

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    img.crossOrigin = "anonymous";
    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(svgBlob);

    img.onload = async () => {
      canvas.width = qrSize;
      canvas.height = qrSize;
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, qrSize, qrSize);
      ctx.drawImage(img, 0, 0);

      const logoImg = new Image();
      logoImg.crossOrigin = "anonymous";

      await new Promise<void>((resolve, reject) => {
        logoImg.onload = () => {
          const logoSize = qrSize * 0.2;
          const logoX = (qrSize - logoSize) / 2;
          const logoY = (qrSize - logoSize) / 2;

          if (logoBgColor !== "transparent") {
            ctx.fillStyle = logoBgColor;
            ctx.fillRect(logoX - 4, logoY - 4, logoSize + 8, logoSize + 8);
          }

          ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
          resolve();
        };
        logoImg.onerror = () => resolve();
        logoImg.src = logoUrl;
      });

      canvas.toBlob((blob) => {
        if (!blob) return;
        const pngUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = pngUrl;
        link.download = `${venueName.toLowerCase().replace(/\s+/g, "-")}-qr.svg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(pngUrl);
        URL.revokeObjectURL(url);
      });
    };

    img.src = url;
  };

  const downloadPNG = async () => {
    if (!qrRef.current) return;
    const svg = qrRef.current.querySelector("svg");
    if (!svg) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    img.crossOrigin = "anonymous";
    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(svgBlob);

    img.onload = async () => {
      const scale = 4;
      const outputSize = qrSize * scale;
      canvas.width = outputSize;
      canvas.height = outputSize;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, outputSize, outputSize);
      ctx.drawImage(img, 0, 0, outputSize, outputSize);

      if (logoUrl) {
        const logoImg = new Image();
        logoImg.crossOrigin = "anonymous";

        await new Promise<void>((resolve, reject) => {
          logoImg.onload = () => {
            const logoSize = outputSize * 0.2;
            const logoX = (outputSize - logoSize) / 2;
            const logoY = (outputSize - logoSize) / 2;

            if (logoBgColor !== "transparent") {
              ctx.fillStyle = logoBgColor;
              ctx.fillRect(
                logoX - 4 * scale,
                logoY - 4 * scale,
                logoSize + 8 * scale,
                logoSize + 8 * scale,
              );
            }

            ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
            resolve();
          };
          logoImg.onerror = () => resolve();
          logoImg.src = logoUrl;
        });
      }

      canvas.toBlob((blob) => {
        if (!blob) return;
        const pngUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = pngUrl;
        link.download = `${venueName.toLowerCase().replace(/\s+/g, "-")}-qr.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(pngUrl);
        URL.revokeObjectURL(url);
      });
    };

    img.src = url;
  };

  const downloadPDF = async () => {
    if (!qrRef.current) return;
    const svg = qrRef.current.querySelector("svg");
    if (!svg) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    img.crossOrigin = "anonymous";
    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(svgBlob);

    img.onload = async () => {
      const pdfWidth = 210;
      const pdfHeight = 297;
      const margin = 20;
      const qrPdfSize = 100;

      canvas.width = pdfWidth * 3;
      canvas.height = pdfHeight * 3;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const x = (canvas.width - qrPdfSize * 3) / 2;
      const y = margin * 3 + 60;

      ctx.fillStyle = bgColor;
      ctx.fillRect(x, y, qrPdfSize * 3, qrPdfSize * 3);
      ctx.drawImage(img, x, y, qrPdfSize * 3, qrPdfSize * 3);

      if (logoUrl) {
        const logoImg = new Image();
        logoImg.crossOrigin = "anonymous";

        await new Promise<void>((resolve) => {
          logoImg.onload = () => {
            const logoSize = qrPdfSize * 3 * 0.2;
            const logoX = x + (qrPdfSize * 3 - logoSize) / 2;
            const logoY = y + (qrPdfSize * 3 - logoSize) / 2;

            if (logoBgColor !== "transparent") {
              ctx.fillStyle = logoBgColor;
              ctx.fillRect(logoX - 4, logoY - 4, logoSize + 8, logoSize + 8);
            }

            ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
            resolve();
          };
          logoImg.onerror = () => resolve();
          logoImg.src = logoUrl;
        });
      }

      ctx.fillStyle = "#000000";
      ctx.font = "bold 48px Arial";
      ctx.textAlign = "center";
      ctx.fillText(venueName, canvas.width / 2, margin * 3 + 30);

      ctx.font = "32px Arial";
      ctx.fillText(
        "Scan to view our menu",
        canvas.width / 2,
        y + qrPdfSize * 3 + 50,
      );

      canvas.toBlob((blob) => {
        if (!blob) return;
        const pdfUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = pdfUrl;
        link.download = `${venueName.toLowerCase().replace(/\s+/g, "-")}-qr.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(pdfUrl);
        URL.revokeObjectURL(url);
      });
    };

    img.src = url;
  };

  const downloadTableTent = async () => {
    if (!qrRef.current) return;
    const svg = qrRef.current.querySelector("svg");
    if (!svg) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    img.crossOrigin = "anonymous";
    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(svgBlob);

    img.onload = async () => {
      const width = 1200;
      const height = 1600;
      canvas.width = width;
      canvas.height = height;

      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, "#fafafa");
      gradient.addColorStop(1, "#f4f4f5");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "#000000";
      ctx.font = "bold 72px Arial";
      ctx.textAlign = "center";
      ctx.fillText(venueName, width / 2, 120);

      ctx.font = "36px Arial";
      ctx.fillStyle = "#52525b";
      ctx.fillText("Scan for our digital menu", width / 2, 180);

      const qrDisplaySize = 500;
      const qrX = (width - qrDisplaySize) / 2;
      const qrY = 250;

      ctx.shadowColor = "rgba(0, 0, 0, 0.1)";
      ctx.shadowBlur = 20;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 10;
      ctx.fillStyle = bgColor;
      ctx.fillRect(qrX - 20, qrY - 20, qrDisplaySize + 40, qrDisplaySize + 40);
      ctx.shadowColor = "transparent";

      ctx.drawImage(img, qrX, qrY, qrDisplaySize, qrDisplaySize);

      if (logoUrl) {
        const logoImg = new Image();
        logoImg.crossOrigin = "anonymous";

        await new Promise<void>((resolve) => {
          logoImg.onload = () => {
            const logoSize = qrDisplaySize * 0.2;
            const logoX = qrX + (qrDisplaySize - logoSize) / 2;
            const logoY = qrY + (qrDisplaySize - logoSize) / 2;

            if (logoBgColor !== "transparent") {
              ctx.fillStyle = logoBgColor;
              ctx.fillRect(logoX - 4, logoY - 4, logoSize + 8, logoSize + 8);
            }

            ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
            resolve();
          };
          logoImg.onerror = () => resolve();
          logoImg.src = logoUrl;
        });
      }

      ctx.fillStyle = "#71717a";
      ctx.font = "28px Arial";
      ctx.fillText(
        "Point your camera at the QR code",
        width / 2,
        qrY + qrDisplaySize + 100,
      );
      ctx.fillText("No app required", width / 2, qrY + qrDisplaySize + 140);

      ctx.strokeStyle = "#e4e4e7";
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.moveTo(100, height / 2);
      ctx.lineTo(width - 100, height / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.save();
      ctx.translate(width / 2, height);
      ctx.rotate(Math.PI);
      ctx.fillStyle = "#000000";
      ctx.font = "bold 72px Arial";
      ctx.textAlign = "center";
      ctx.fillText(venueName, 0, 120);
      ctx.font = "36px Arial";
      ctx.fillStyle = "#52525b";
      ctx.fillText("Scan for our digital menu", 0, 180);
      ctx.restore();

      canvas.toBlob((blob) => {
        if (!blob) return;
        const tentUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = tentUrl;
        link.download = `${venueName.toLowerCase().replace(/\s+/g, "-")}-table-tent.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(tentUrl);
        URL.revokeObjectURL(url);
      });
    };

    img.src = url;
  };

  const presets = [
    { label: "Classic", fg: "#000000", bg: "#ffffff" },
    { label: "Warm", fg: "#78350f", bg: "#fffbeb" },
    { label: "Modern", fg: "#18181b", bg: "#fafafa" },
    { label: "Mint", fg: "#064e3b", bg: "#ecfdf5" },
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
        <p className="mt-1 text-sm text-zinc-500">
          Generate a QR code linking to your public menu.
        </p>

        {/* <div className="mt-4 flex gap-2 border-b border-zinc-200 dark:border-zinc-700">
          <button
            onClick={() => setActiveTab("settings")}
            className={`px-4 py-2 text-sm font-medium transition border-b-2 ${
              activeTab === "settings"
                ? "border-zinc-900 text-zinc-900 dark:border-white dark:text-white"
                : "border-transparent text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
            }`}
          >
            Settings
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`px-4 py-2 text-sm font-medium transition border-b-2 ${
              activeTab === "analytics"
                ? "border-zinc-900 text-zinc-900 dark:border-white dark:text-white"
                : "border-transparent text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
            }`}
          >
            Analytics
          </button>
        </div> */}
      </div>

      {activeTab === "settings" && (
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
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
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

              {/* <div className="mt-4">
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
          </div> */}

              <div className="mt-4">
                <label className="text-xs font-medium uppercase text-zinc-400">
                  Logo (Optional)
                </label>
                <p className="mt-1 text-xs text-zinc-500">
                  Add your logo to the center of the QR code
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                {logoUrl ? (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="relative h-16 w-16 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-600">
                      <img
                        src={logoUrl}
                        alt="Logo"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      {usingCafeLogo && (
                        <span className="text-xs text-zinc-500">
                          Using cafe logo
                        </span>
                      )}
                      <button
                        onClick={removeLogo}
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-2 flex flex-col gap-2">
                    {cafeLogo && (
                      <button
                        onClick={useCafeLogo}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-600"
                      >
                        <FileImage size={16} /> Use Cafe Logo
                      </button>
                    )}
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
                    >
                      <Upload size={16} /> Upload Different Logo
                    </button>
                  </div>
                )}
              </div>

              {logoUrl && (
                <div className="mt-4">
                  <label className="text-xs font-medium uppercase text-zinc-400">
                    Logo Background
                  </label>
                  <p className="mt-1 text-xs text-zinc-500">
                    Background color behind the logo
                  </p>
                  <div className="mt-2 flex gap-2">
                    <button
                      onClick={() => setLogoBgColor("transparent")}
                      className={`flex-1 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                        logoBgColor === "transparent"
                          ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900"
                          : "border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
                      }`}
                    >
                      Transparent
                    </button>
                    <div className="flex-1">
                      <input
                        type="color"
                        value={
                          logoBgColor === "transparent"
                            ? "#ffffff"
                            : logoBgColor
                        }
                        onChange={(e) => setLogoBgColor(e.target.value)}
                        className="h-full w-full cursor-pointer rounded-lg border border-zinc-200 dark:border-zinc-600"
                      />
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => {
                  setQrSize(256);
                  setFgColor("#000000");
                  setBgColor("#ffffff");
                  setLogoBgColor("#ffffff");
                  removeLogo();
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
              >
                <RotateCcw size={14} /> Reset All
              </button>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                Download Options
              </h3>
              <div className="mt-4 space-y-2">
                {/* <button
                  onClick={downloadSVG}
                  className="flex w-full items-center gap-3 rounded-lg border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-700"
                >
                  <FileImage size={18} />
                  <div className="flex-1 text-left">
                    <div className="font-semibold">SVG Format</div>
                    <div className="text-xs text-zinc-500">
                      Vector, scalable to any size
                    </div>
                  </div>
                </button> */}
                <button
                  onClick={downloadPNG}
                  className="flex w-full items-center gap-3 rounded-lg border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-700"
                >
                  <FileImage size={18} />
                  <div className="flex-1 text-left">
                    <div className="font-semibold">PNG Format</div>
                    <div className="text-xs text-zinc-500">
                      High quality raster image
                    </div>
                  </div>
                </button>
                {/* <button
              onClick={downloadPDF}
              className="flex w-full items-center gap-3 rounded-lg border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-700"
            >
              <Download size={18} />
              <div className="flex-1 text-left">
                <div className="font-semibold">PDF Format</div>
                <div className="text-xs text-zinc-500">Print-ready document</div>
              </div>
            </button> */}
                {/* <button
              onClick={downloadTableTent}
              className="flex w-full items-center gap-3 rounded-lg bg-zinc-900 px-4 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
            >
              <Printer size={18} />
              <div className="flex-1 text-left">
                <div className="font-semibold">Table Tent Template</div>
                <div className="text-xs opacity-80">Foldable stand-up card</div>
              </div>
            </button> */}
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
                value={
                  typeof window !== "undefined" && venueSlug
                    ? new URL(
                        `/menu/${venueSlug}?qr=1`,
                        window.location.origin,
                      ).toString()
                    : ""
                }
                size={qrSize}
                fgColor={fgColor}
                bgColor={bgColor}
                level="H"
                includeMargin={false}
                imageSettings={
                  logoUrl
                    ? {
                        src: logoUrl,
                        height: qrSize * 0.2,
                        width: qrSize * 0.2,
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
      )}

      {/* {activeTab === "analytics" && <QRAnalytics venueId={venueId} />} */}
    </div>
  );
}
