import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

export const revalidate = 60;

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  created_at: string;
  featured_image: string | null;
}

async function getPost(slug: string): Promise<BlogPost | null> {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (error) {
    console.error("Error fetching blog post:", error);
    return null;
  }

  return data;
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-(--brand-green)">
                GoMenu
              </Link>
            </div>
            <div className="hidden md:flex md:items-center md:gap-8">
              <Link href="/#features" className="text-sm font-medium text-zinc-700 hover:text-(--brand-green)">
                Features
              </Link>
              <Link href="/pricing" className="text-sm font-medium text-zinc-700 hover:text-(--brand-green)">
                Pricing
              </Link>
              <Link href="/blog" className="text-sm font-medium text-zinc-700 hover:text-(--brand-green)">
                Blog
              </Link>
              <Link
                href="/auth/login"
                className="rounded-lg bg-(--brand-green) px-4 py-2 text-sm font-medium text-white hover:bg-[oklch(0.25_0.18_160)] transition"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <article className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm font-medium text-(--brand-green) hover:underline"
          >
            ← Back to Blog
          </Link>

          <header className="mt-8">
            <time className="text-sm text-zinc-500">
              {new Date(post.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="mt-4 text-lg text-zinc-600">{post.excerpt}</p>
            )}
          </header>

          {post.featured_image ? (
            <div className="mt-8 aspect-video w-full overflow-hidden rounded-2xl">
              <img
                src={post.featured_image}
                alt={post.title}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="mt-8 aspect-video w-full rounded-2xl bg-gradient-to-br from-(--brand-green) to-[oklch(0.25_0.18_160)]" />
          )}

          <div
            className="prose prose-lg prose-zinc mt-12 max-w-none"
            style={{
              color: "rgb(63 63 70)",
            }}
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          <div className="mt-16 rounded-2xl border-2 border-(--brand-green) bg-zinc-50 p-8 text-center">
            <h3 className="text-2xl font-bold text-zinc-900">Ready to get started?</h3>
            <p className="mt-2 text-zinc-600">
              Transform your restaurant with digital menus today
            </p>
            <Link
              href="/auth/login"
              className="mt-6 inline-block rounded-lg bg-(--brand-green) px-8 py-3 text-base font-semibold text-white hover:bg-[oklch(0.25_0.18_160)] transition"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </article>

      <footer className="border-t border-zinc-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="text-lg font-semibold text-zinc-900">GoMenu</h3>
              <p className="mt-2 text-sm text-zinc-600">
                Digital menu solutions for Filipino restaurants and cafes.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900">Product</h4>
              <ul className="mt-4 space-y-2">
                <li><Link href="/#features" className="text-sm text-zinc-600 hover:text-(--brand-green)">Features</Link></li>
                <li><Link href="/pricing" className="text-sm text-zinc-600 hover:text-(--brand-green)">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900">Resources</h4>
              <ul className="mt-4 space-y-2">
                <li><Link href="/blog" className="text-sm text-zinc-600 hover:text-(--brand-green)">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900">Legal</h4>
              <ul className="mt-4 space-y-2">
                <li><Link href="#" className="text-sm text-zinc-600 hover:text-(--brand-green)">Privacy</Link></li>
                <li><Link href="#" className="text-sm text-zinc-600 hover:text-[oklch(0.25_0.18_160)]">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-zinc-200 pt-8 text-center">
            <p className="text-sm text-zinc-600">© 2026 GoMenu. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
