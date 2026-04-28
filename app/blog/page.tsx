import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Resources",
  description: "Tips, guides, and insights for restaurant owners. Learn how to grow your business with digital menus.",
};

export default function BlogPage() {
  const placeholderPosts = [
    {
      id: "1",
      title: "5 Ways Digital Menus Can Boost Your Restaurant Sales",
      excerpt: "Discover how switching to digital menus can increase customer engagement and drive more revenue for your restaurant.",
      slug: "digital-menus-boost-sales",
      created_at: "2026-04-15",
      featured_image: null,
    },
    {
      id: "2",
      title: "The Complete Guide to QR Code Menus in the Philippines",
      excerpt: "Everything you need to know about implementing QR code menus in your Philippine restaurant or cafe.",
      slug: "qr-code-menus-philippines-guide",
      created_at: "2026-04-10",
      featured_image: null,
    },
    {
      id: "3",
      title: "How to Choose the Perfect Menu Template for Your Cafe",
      excerpt: "Tips and best practices for selecting a menu design that reflects your brand and appeals to customers.",
      slug: "choose-perfect-menu-template",
      created_at: "2026-04-05",
      featured_image: null,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-[oklch(0.35_0.15_160)]">
                GoMenu.ph
              </Link>
            </div>
            <div className="hidden md:flex md:items-center md:gap-8">
              <Link href="/#features" className="text-sm font-medium text-zinc-700 hover:text-[oklch(0.35_0.15_160)]">
                Features
              </Link>
              <Link href="/pricing" className="text-sm font-medium text-zinc-700 hover:text-[oklch(0.35_0.15_160)]">
                Pricing
              </Link>
              <Link href="/blog" className="text-sm font-medium text-[oklch(0.35_0.15_160)]">
                Blog
              </Link>
              <Link
                href="/auth/login"
                className="rounded-lg bg-[oklch(0.35_0.15_160)] px-4 py-2 text-sm font-medium text-white hover:bg-[oklch(0.25_0.18_160)] transition"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
              Blog & Resources
            </h1>
            <p className="mt-4 text-lg text-zinc-600">
              Tips, guides, and insights for restaurant owners
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {placeholderPosts.map((post) => (
              <article
                key={post.id}
                className="group rounded-2xl border border-zinc-200 bg-white p-6 transition hover:shadow-lg"
              >
                {post.featured_image ? (
                  <div className="aspect-video w-full overflow-hidden rounded-lg bg-zinc-100">
                    <img
                      src={post.featured_image}
                      alt={post.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-video w-full rounded-lg bg-gradient-to-br from-[oklch(0.35_0.15_160)] to-[oklch(0.25_0.18_160)]" />
                )}
                <div className="mt-6">
                  <time className="text-sm text-zinc-500">
                    {new Date(post.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <h2 className="mt-2 text-xl font-semibold text-zinc-900 group-hover:text-[oklch(0.35_0.15_160)] transition">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-2 text-zinc-600">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-4 inline-flex items-center text-sm font-medium text-[oklch(0.35_0.15_160)] hover:underline"
                  >
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-zinc-200 bg-zinc-50 p-8 text-center">
            <h3 className="text-xl font-semibold text-zinc-900">Coming Soon</h3>
            <p className="mt-2 text-zinc-600">
              We&apos;re working on more helpful content for restaurant owners. Check back soon!
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="text-lg font-semibold text-zinc-900">GoMenu.ph</h3>
              <p className="mt-2 text-sm text-zinc-600">
                Digital menu solutions for Philippine restaurants and cafes.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900">Product</h4>
              <ul className="mt-4 space-y-2">
                <li><Link href="/#features" className="text-sm text-zinc-600 hover:text-[oklch(0.35_0.15_160)]">Features</Link></li>
                <li><Link href="/pricing" className="text-sm text-zinc-600 hover:text-[oklch(0.35_0.15_160)]">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900">Resources</h4>
              <ul className="mt-4 space-y-2">
                <li><Link href="/blog" className="text-sm text-zinc-600 hover:text-[oklch(0.35_0.15_160)]">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900">Legal</h4>
              <ul className="mt-4 space-y-2">
                <li><Link href="#" className="text-sm text-zinc-600 hover:text-[oklch(0.35_0.15_160)]">Privacy</Link></li>
                <li><Link href="#" className="text-sm text-zinc-600 hover:text-[oklch(0.35_0.15_160)]">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-zinc-200 pt-8 text-center">
            <p className="text-sm text-zinc-600">© 2026 GoMenu.ph. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
