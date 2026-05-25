import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold text-zinc-900">GoMenu</h3>
            <p className="mt-2 text-sm text-zinc-600">
              Digital menu solutions for Filipino restaurants and cafes.
            </p>
            <div className="mt-4 space-y-2">
              <p className="text-sm text-zinc-600">
                <span className="font-semibold">Email:</span>{" "}
                <a
                  href="mailto:hello@contact.gomenu.ph"
                  className="hover:text-(--brand-green)"
                >
                  hello@contact.gomenu.ph
                </a>
              </p>
              <p className="text-sm text-zinc-600">
                <span className="font-semibold">Address:</span> San Pablo
                City, Laguna, Philippines, 4000
              </p>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-zinc-900">Product</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/#features"
                  className="text-sm text-zinc-600 hover:text-(--brand-green)"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/demo/admin"
                  className="text-sm text-zinc-600 hover:text-(--brand-green)"
                >
                  Try Full Demo
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-zinc-900">
              Resources
            </h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-zinc-600 hover:text-(--brand-green)"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-zinc-900">Legal</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-zinc-600 hover:text-(--brand-green)"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-zinc-600 hover:text-(--brand-green)"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-zinc-200 pt-8 text-center">
          <p className="text-sm text-zinc-600">
            © 2026 GoMenu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
