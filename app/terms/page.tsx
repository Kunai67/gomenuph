import Link from "next/link";
import Navigation from "../components/Navigation";

export const metadata = {
  title: "Terms and Conditions | GoMenu",
  description: "Terms and conditions for GoMenu digital menu platform",
};

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-zinc-900 mb-8">Terms and Conditions</h1>
        <p className="text-sm text-zinc-600 mb-8">Last updated: May 8, 2026</p>

        <div className="prose prose-zinc max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">1. Agreement to Terms</h2>
            <p className="text-zinc-700 mb-4">
              By accessing or using GoMenu, you agree to be bound by these Terms and Conditions. If you 
              disagree with any part of these terms, you may not access the service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">2. Description of Service</h2>
            <p className="text-zinc-700 mb-4">
              GoMenu provides a digital menu platform that allows restaurants and cafes to create, manage, 
              and display their menus through QR codes. The service includes menu customization, analytics, 
              and various templates for menu presentation.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">3. User Accounts</h2>
            <p className="text-zinc-700 mb-4">When you create an account with us, you must provide accurate, complete, and current information. You are responsible for:</p>
            <ul className="list-disc pl-6 space-y-2 text-zinc-700">
              <li>Maintaining the confidentiality of your account and password</li>
              <li>Restricting access to your computer and account</li>
              <li>All activities that occur under your account</li>
              <li>Notifying us immediately of any unauthorized use</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">4. Acceptable Use</h2>
            <p className="text-zinc-700 mb-4">You agree not to use GoMenu to:</p>
            <ul className="list-disc pl-6 space-y-2 text-zinc-700">
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe upon the rights of others</li>
              <li>Transmit any harmful or malicious code</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Use the service for any fraudulent or illegal purpose</li>
              <li>Upload content that is offensive, defamatory, or inappropriate</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">5. Intellectual Property</h2>
            <p className="text-zinc-700 mb-4">
              The service and its original content, features, and functionality are owned by GoMenu and are 
              protected by international copyright, trademark, patent, trade secret, and other intellectual 
              property laws. You retain all rights to the content you upload to the service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">6. Subscription and Payment</h2>
            <p className="text-zinc-700 mb-4">
              Some parts of the service are billed on a subscription basis. You will be billed in advance 
              on a recurring and periodic basis. Billing cycles are set on a monthly or annual basis, 
              depending on the type of subscription plan you select.
            </p>
            <p className="text-zinc-700 mb-4">
              At the end of each billing cycle, your subscription will automatically renew unless you cancel 
              it or we cancel it. You may cancel your subscription renewal through your account settings.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">7. Refund Policy</h2>
            <p className="text-zinc-700 mb-4">
              We offer a 14-day money-back guarantee for new subscriptions. If you are not satisfied with 
              our service within the first 14 days of your subscription, you may request a full refund. 
              Refunds beyond this period are at our sole discretion.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">8. Service Availability</h2>
            <p className="text-zinc-700 mb-4">
              We strive to maintain high availability of our service but do not guarantee uninterrupted 
              access. We reserve the right to modify, suspend, or discontinue the service at any time 
              without notice. We will not be liable if for any reason all or any part of the service is 
              unavailable at any time.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">9. Limitation of Liability</h2>
            <p className="text-zinc-700 mb-4">
              In no event shall GoMenu, nor its directors, employees, partners, agents, suppliers, or 
              affiliates, be liable for any indirect, incidental, special, consequential, or punitive 
              damages, including without limitation, loss of profits, data, use, goodwill, or other 
              intangible losses, resulting from your access to or use of or inability to access or use 
              the service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">10. Termination</h2>
            <p className="text-zinc-700 mb-4">
              We may terminate or suspend your account immediately, without prior notice or liability, for 
              any reason whatsoever, including without limitation if you breach the Terms. Upon termination, 
              your right to use the service will immediately cease.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">11. Changes to Terms</h2>
            <p className="text-zinc-700 mb-4">
              We reserve the right to modify or replace these Terms at any time. If a revision is material, 
              we will provide at least 30 days notice prior to any new terms taking effect. What constitutes 
              a material change will be determined at our sole discretion.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">12. Governing Law</h2>
            <p className="text-zinc-700 mb-4">
              These Terms shall be governed and construed in accordance with the laws of the Philippines, 
              without regard to its conflict of law provisions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-zinc-900 mb-4">13. Contact Us</h2>
            <p className="text-zinc-700 mb-4">
              If you have any questions about these Terms, please contact us at:
            </p>
            <p className="text-zinc-700">
              Email: <a href="mailto:legal@gomenu.ph" className="text-(--brand-green) hover:underline">legal@gomenu.ph</a>
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-200">
          <Link 
            href="/" 
            className="text-(--brand-green) hover:underline font-medium"
          >
            ← Back to Home
          </Link>
        </div>
      </main>
    </div>
  );
}
