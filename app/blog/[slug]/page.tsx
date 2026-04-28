import Link from "next/link";
import { notFound } from "next/navigation";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const placeholderPosts: Record<string, {
    title: string;
    content: string;
    created_at: string;
    author: string;
  }> = {
    "digital-menus-boost-sales": {
      title: "5 Ways Digital Menus Can Boost Your Restaurant Sales",
      content: `
        <p>Digital menus are transforming the restaurant industry in the Philippines. Here are five proven ways they can increase your revenue:</p>
        
        <h2>1. Real-Time Menu Updates</h2>
        <p>Update prices, add specials, or remove sold-out items instantly. No more reprinting costs or outdated menus.</p>
        
        <h2>2. Enhanced Customer Experience</h2>
        <p>Customers can browse your menu at their own pace, view high-quality images, and make informed decisions.</p>
        
        <h2>3. Valuable Analytics</h2>
        <p>Track which items are viewed most, peak browsing times, and customer behavior patterns to optimize your menu.</p>
        
        <h2>4. Reduced Operating Costs</h2>
        <p>Eliminate printing costs and reduce staff time spent explaining menu items.</p>
        
        <h2>5. Improved Hygiene</h2>
        <p>Contactless menus reduce touchpoints and show customers you care about their safety.</p>
        
        <p>Ready to modernize your restaurant? Get started with GoMenu.ph today.</p>
      `,
      created_at: "2026-04-15",
      author: "GoMenu Team",
    },
    "qr-code-menus-philippines-guide": {
      title: "The Complete Guide to QR Code Menus in the Philippines",
      content: `
        <p>QR code menus have become essential for Philippine restaurants. This comprehensive guide covers everything you need to know.</p>
        
        <h2>What Are QR Code Menus?</h2>
        <p>QR code menus allow customers to scan a code with their smartphone to view your digital menu instantly.</p>
        
        <h2>Benefits for Philippine Restaurants</h2>
        <p>Perfect for the Filipino market where smartphone penetration is high and customers appreciate modern technology.</p>
        
        <h2>How to Implement</h2>
        <p>Setting up QR code menus is simple with GoMenu.ph. Create your menu, generate QR codes, and print them for your tables.</p>
        
        <h2>Best Practices</h2>
        <p>Place QR codes prominently, ensure good lighting for scanning, and keep your menu updated regularly.</p>
        
        <p>Start your digital menu journey with GoMenu.ph today.</p>
      `,
      created_at: "2026-04-10",
      author: "GoMenu Team",
    },
    "choose-perfect-menu-template": {
      title: "How to Choose the Perfect Menu Template for Your Cafe",
      content: `
        <p>Your menu design reflects your brand. Here's how to choose the perfect template for your cafe.</p>
        
        <h2>Consider Your Brand Identity</h2>
        <p>Choose colors and fonts that match your cafe's aesthetic. GoMenu.ph offers 7 distinct templates to match any style.</p>
        
        <h2>Prioritize Readability</h2>
        <p>Ensure text is clear and easy to read on mobile devices. Good contrast and appropriate font sizes are essential.</p>
        
        <h2>Showcase Your Items</h2>
        <p>Use high-quality images to make your dishes look appetizing. Visual appeal drives sales.</p>
        
        <h2>Keep It Simple</h2>
        <p>Don't overwhelm customers with too many options. Organize items into clear categories.</p>
        
        <h2>Test on Mobile</h2>
        <p>Most customers will view your menu on smartphones. Make sure it looks great on all devices.</p>
        
        <p>Explore our template gallery at GoMenu.ph to find your perfect match.</p>
      `,
      created_at: "2026-04-05",
      author: "GoMenu Team",
    },
  };

  const post = placeholderPosts[params.slug];

  if (!post) {
    notFound();
  }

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
              <Link href="/blog" className="text-sm font-medium text-zinc-700 hover:text-[oklch(0.35_0.15_160)]">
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

      <article className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm font-medium text-[oklch(0.35_0.15_160)] hover:underline"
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
            <p className="mt-4 text-lg text-zinc-600">By {post.author}</p>
          </header>

          <div className="mt-8 aspect-video w-full rounded-2xl bg-gradient-to-br from-[oklch(0.35_0.15_160)] to-[oklch(0.25_0.18_160)]" />

          <div
            className="prose prose-lg prose-zinc mt-12 max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
            style={{
              color: "rgb(63 63 70)",
            }}
          />

          <div className="mt-16 rounded-2xl border-2 border-[oklch(0.35_0.15_160)] bg-zinc-50 p-8 text-center">
            <h3 className="text-2xl font-bold text-zinc-900">Ready to get started?</h3>
            <p className="mt-2 text-zinc-600">
              Transform your restaurant with digital menus today
            </p>
            <Link
              href="/auth/login"
              className="mt-6 inline-block rounded-lg bg-[oklch(0.35_0.15_160)] px-8 py-3 text-base font-semibold text-white hover:bg-[oklch(0.25_0.18_160)] transition"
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
                <li><Link href="#" className="text-sm text-zinc-600 hover:text-[oklch(0.25_0.18_160)]">Terms</Link></li>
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
