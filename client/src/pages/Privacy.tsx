import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

function ScrollReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#0A1929] text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-md bg-[#0A1929]/80">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src="/logo_mono.png" alt="LifeMath" className="w-8 h-8" />
            <span className="font-display font-bold text-lg">The Life<strong>Math</strong> App</span>
          </a>
          <a href="/" className="text-sm text-[#B3E5FC] hover:text-[#1E88E5] transition-colors">
            ← Back to Home
          </a>
        </div>
      </nav>

      {/* Content */}
      <div className="py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <ScrollReveal>
            <h1 className="text-5xl md:text-6xl font-display font-extrabold mb-4 tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-lg text-[#B3E5FC] mb-12">
              Last Updated: February 13, 2026
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-3xl font-display font-bold mb-4">
                  THE LIFEMATH APP Privacy Policy
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  The LifeMath App ("LifeMath", "we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains what information we collect, how we use it, and your choices.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  1. Information That Stays On Your Device
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  Your financial data — including income, expenses, budgets, receipts, debts, savings goals, loans, subscriptions, and calculation history — is stored locally on your device using on-device databases (Isar and SharedPreferences). We do not have access to this data. We cannot see it, retrieve it, or share it. If you delete the app, this data is deleted with it.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  2. Information We Collect
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">a) Anonymous Usage Analytics</h3>
                    <p className="text-[#B3E5FC] leading-relaxed">
                      We use Firebase Analytics (provided by Google) to collect anonymous usage data, including:
                    </p>
                    <ul className="list-disc list-inside text-[#B3E5FC] mt-2 space-y-1">
                      <li>Which app screens are viewed</li>
                      <li>Which calculators and tools are used</li>
                      <li>General app engagement metrics (session duration, frequency of use)</li>
                      <li>App errors and crashes</li>
                    </ul>
                    <p className="text-[#B3E5FC] leading-relaxed mt-3">
                      This data does NOT include your financial numbers, personal information, or any data you enter into calculators or trackers. It is used solely to understand which features are popular and to improve the app.
                    </p>
                    <p className="text-[#B3E5FC] leading-relaxed mt-2">
                      You can opt out of analytics collection in your device settings.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">b) Purchase Information</h3>
                    <p className="text-[#B3E5FC] leading-relaxed">
                      If you subscribe to LifeMath Pro, your purchase is processed by Apple (App Store) or Google (Play Store) through their respective payment systems. We use RevenueCat to manage subscription status. We receive confirmation of your subscription status but do NOT receive your payment details (credit card number, billing address, etc.).
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">c) Currency Exchange Rates</h3>
                    <p className="text-[#B3E5FC] leading-relaxed">
                      The currency converter feature makes requests to third-party exchange rate APIs to retrieve current conversion rates. These requests do not include any personal information.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">d) Receipt Scanning (OCR)</h3>
                    <p className="text-[#B3E5FC] leading-relaxed">
                      If you use the receipt scanning feature, image processing is performed entirely on your device using Google ML Kit. Receipt images and extracted text are not uploaded to any server.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">e) Email Address (Newsletter)</h3>
                    <p className="text-[#B3E5FC] leading-relaxed">
                      If you choose to subscribe to our newsletter on our website, we collect your email address. This data is used solely to send you updates about LifeMath features, improvements, and announcements. You can unsubscribe at any time by clicking the unsubscribe link in any email.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  3. Information We Do Not Collect
                </h2>
                <ul className="list-disc list-inside text-[#B3E5FC] space-y-2">
                  <li>Bank account credentials or financial institution logins</li>
                  <li>Social Security numbers or government identification</li>
                  <li>Your actual income, expenses, debts, or financial details</li>
                  <li>Your name, email address, or phone number (no account is required)</li>
                  <li>Your location data</li>
                  <li>Your contacts</li>
                  <li>Your photos (except temporarily for receipt scanning, processed on-device)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  4. Third-Party Services
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed mb-4">
                  LifeMath integrates the following third-party services:
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-[#B3E5FC]">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-2 px-4">Service</th>
                        <th className="text-left py-2 px-4">Purpose</th>
                        <th className="text-left py-2 px-4">Data Shared</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-white/10">
                        <td className="py-2 px-4">Firebase Analytics (Google)</td>
                        <td className="py-2 px-4">Anonymous usage analytics</td>
                        <td className="py-2 px-4">Anonymous usage events</td>
                      </tr>
                      <tr className="border-b border-white/10">
                        <td className="py-2 px-4">RevenueCat</td>
                        <td className="py-2 px-4">Subscription management</td>
                        <td className="py-2 px-4">Purchase status</td>
                      </tr>
                      <tr className="border-b border-white/10">
                        <td className="py-2 px-4">Google ML Kit</td>
                        <td className="py-2 px-4">On-device receipt scanning</td>
                        <td className="py-2 px-4">None (on-device only)</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-4">Exchange Rate APIs</td>
                        <td className="py-2 px-4">Currency conversion rates</td>
                        <td className="py-2 px-4">None (rate requests only)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  5. Data Retention
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  Your financial data exists only on your device and is retained until you delete it or uninstall the app.
                </p>
                <p className="text-[#B3E5FC] leading-relaxed mt-3">
                  Anonymous analytics data is retained by Firebase according to Google's standard retention policies (typically 14 months for event data).
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  6. Children's Privacy
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  LifeMath is not directed at children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  7. Data Security
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  Your financial data is stored locally on your device and protected by your device's built-in security (passcode, biometrics, encryption). Since we do not store your financial data on any server, there is no server-side data to breach.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  8. Your Rights
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed mb-3">
                  Depending on your jurisdiction, you may have rights including:
                </p>
                <ul className="list-disc list-inside text-[#B3E5FC] space-y-2">
                  <li>Right to know what data is collected (this policy describes it fully)</li>
                  <li>Right to delete your data (delete the app to remove all local data; contact us to request deletion of analytics data)</li>
                  <li>Right to opt out of analytics (available via device settings)</li>
                </ul>
                <p className="text-[#B3E5FC] leading-relaxed mt-4">
                  <strong>For California residents (CCPA):</strong> We do not sell personal information.
                </p>
                <p className="text-[#B3E5FC] leading-relaxed">
                  <strong>For EU/UK residents (GDPR):</strong> Our lawful basis for processing analytics data is legitimate interest in improving our app.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  9. Changes to This Policy
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify users of material changes through an in-app notice or by updating the "Last Updated" date above.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  10. Contact Us
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  If you have questions about this Privacy Policy, contact us at:
                </p>
                <div className="mt-4 p-6 bg-[#132F4C] rounded-lg border border-white/10">
                  <p className="text-[#B3E5FC]">[YOUR EMAIL ADDRESS]</p>
                  <p className="text-[#B3E5FC]">The LifeMath App</p>
                  <p className="text-[#B3E5FC]">Canada</p>
                </div>
              </section>

              <div className="mt-12 p-6 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-lg">
                <p className="text-[#22C55E] font-semibold">
                  ✓ This privacy policy complies with Apple App Store and Google Play Store requirements.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
