"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Upload } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  published: boolean;
  featured_image: string | null;
}

export default function EditBlogPostPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [formData, setFormData] = useState<BlogPost>({
    id: "",
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    published: false,
    featured_image: "",
  });
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [imageUploading, setImageUploading] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await fetch(`/api/blog/${id}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch post");
      }

      setFormData({
        ...data.data,
        excerpt: data.data.excerpt || "",
        featured_image: data.data.featured_image || "",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load post");
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size should be less than 5MB");
      return;
    }

    setImageUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload-blog-image", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to upload image");
      }

      setFormData((prev) => ({
        ...prev,
        featured_image: data.url,
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload image");
    } finally {
      setImageUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(`/api/blog/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update post");
      }

      router.push("/admin/blog");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 p-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-zinc-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <Link
            href="/admin/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog Posts
          </Link>
          <h1 className="mt-4 text-3xl font-bold text-zinc-900">Edit Post</h1>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="rounded-2xl border border-zinc-200 bg-white p-8">
            <div className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-zinc-900">
                  Title *
                </label>
                <input
                  type="text"
                  id="title"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="mt-2 block w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 focus:border-[oklch(0.35_0.15_160)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.35_0.15_160)]"
                />
              </div>

              <div>
                <label htmlFor="slug" className="block text-sm font-medium text-zinc-900">
                  Slug *
                </label>
                <input
                  type="text"
                  id="slug"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="mt-2 block w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 focus:border-[oklch(0.35_0.15_160)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.35_0.15_160)]"
                />
                <p className="mt-1 text-sm text-zinc-500">
                  URL: /blog/{formData.slug}
                </p>
              </div>

              <div>
                <label htmlFor="excerpt" className="block text-sm font-medium text-zinc-900">
                  Excerpt
                </label>
                <textarea
                  id="excerpt"
                  rows={3}
                  value={formData.excerpt || ""}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  className="mt-2 block w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 focus:border-[oklch(0.35_0.15_160)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.35_0.15_160)]"
                />
              </div>

              <div>
                <label htmlFor="content" className="block text-sm font-medium text-zinc-900">
                  Content *
                </label>
                <textarea
                  id="content"
                  required
                  rows={15}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="mt-2 block w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 focus:border-[oklch(0.35_0.15_160)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.35_0.15_160)] font-mono text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900">
                  Featured Image
                </label>
                <div className="mt-2">
                  {formData.featured_image ? (
                    <div className="space-y-2">
                      <img
                        src={formData.featured_image}
                        alt="Featured"
                        className="h-48 w-full rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, featured_image: "" })}
                        className="text-sm text-red-600 hover:text-red-700"
                      >
                        Remove image
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-4">
                      <label
                        htmlFor="image-upload"
                        className="flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                      >
                        <Upload className="h-4 w-4" />
                        {imageUploading ? "Uploading..." : "Upload Image"}
                      </label>
                      <input
                        type="file"
                        id="image-upload"
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={imageUploading}
                        className="hidden"
                      />
                      <span className="text-sm text-zinc-500">or paste image URL below</span>
                    </div>
                  )}
                  {!formData.featured_image && (
                    <input
                      type="url"
                      value={formData.featured_image || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, featured_image: e.target.value })
                      }
                      className="mt-2 block w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 focus:border-[oklch(0.35_0.15_160)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.35_0.15_160)]"
                      placeholder="https://example.com/image.jpg"
                    />
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="published"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                  className="h-4 w-4 rounded border-zinc-300 text-[oklch(0.35_0.15_160)] focus:ring-[oklch(0.35_0.15_160)]"
                />
                <label htmlFor="published" className="text-sm font-medium text-zinc-900">
                  Published
                </label>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-4">
            <Link
              href="/admin/blog"
              className="rounded-lg border border-zinc-300 px-6 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 rounded-lg bg-[oklch(0.35_0.15_160)] px-6 py-2 text-sm font-medium text-white hover:bg-[oklch(0.25_0.18_160)] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="h-4 w-4" />
              {isSubmitting ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
