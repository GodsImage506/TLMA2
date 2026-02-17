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

export default function Terms() {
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
              Terms of Service
            </h1>
            <p className="text-lg text-[#B3E5FC] mb-12">
              Last Updated: February 2026
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-3xl font-display font-bold mb-4">
                  Terms of Service — The LifeMath App
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  Welcome to The LifeMath App ("App", "we", "us", "our"). These Terms of Service ("Terms") govern your use of the App and any related services. By downloading, installing, or using the App, you agree to be bound by these Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  1. Use License
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  We grant you a limited, non-exclusive, non-transferable license to use the App for personal, non-commercial purposes. You may not:
                </p>
                <ul className="list-disc list-inside text-[#B3E5FC] mt-3 space-y-2">
                  <li>Modify, reverse engineer, or decompile the App</li>
                  <li>Use the App for commercial purposes without written permission</li>
                  <li>Attempt to gain unauthorized access to any portion of the App</li>
                  <li>Remove or alter any proprietary notices, labels, or marks</li>
                  <li>Transfer your license to any third party</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  2. Disclaimer of Financial Advice
                </h2>
                <div className="p-6 bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-lg mb-4">
                  <p className="text-[#EF4444] font-bold mb-2">⚠️ IMPORTANT DISCLAIMER</p>
                  <p className="text-[#B3E5FC] leading-relaxed">
                    <strong>LifeMath is not a financial advisor.</strong> The calculations, projections, and tools provided are for informational purposes only. They are not financial advice, investment recommendations, or professional financial guidance.
                  </p>
                  <p className="text-[#B3E5FC] leading-relaxed mt-3">
                    Before making any financial decisions, consult a qualified financial professional, tax advisor, or attorney. We are not responsible for any financial decisions you make based on the App's calculations.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  3. User Responsibilities
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  You are responsible for:
                </p>
                <ul className="list-disc list-inside text-[#B3E5FC] mt-3 space-y-2">
                  <li>The accuracy of all data you enter into the App</li>
                  <li>Maintaining the confidentiality of your device and any account information</li>
                  <li>Complying with all applicable laws and regulations</li>
                  <li>Not using the App for illegal, fraudulent, or harmful purposes</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  4. Subscriptions and Billing
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  If you subscribe to LifeMath Pro:
                </p>
                <ul className="list-disc list-inside text-[#B3E5FC] mt-3 space-y-2">
                  <li>Subscriptions are billed through Apple App Store or Google Play Store</li>
                  <li>Subscriptions automatically renew unless cancelled</li>
                  <li>You can cancel anytime through your device's app store settings</li>
                  <li>Refunds are subject to Apple's and Google's refund policies</li>
                  <li>Prices are subject to change with 30 days' notice</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  5. Intellectual Property
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  The App, including all content, features, and functionality, is owned by LifeMath or its content suppliers and is protected by international copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or transmit any content without our prior written permission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  6. Limitation of Liability
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  TO THE FULLEST EXTENT PERMITTED BY LAW, THE APP IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. WE DISCLAIM ALL WARRANTIES INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                </p>
                <p className="text-[#B3E5FC] leading-relaxed mt-3">
                  IN NO EVENT SHALL WE BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF DATA, REVENUE, OR PROFITS, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  7. Indemnification
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  You agree to indemnify and hold harmless LifeMath from any claims, damages, or expenses arising from your use of the App or violation of these Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  8. Termination
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  We may terminate or suspend your access to the App at any time, with or without cause, with or without notice. Upon termination, your right to use the App ceases immediately.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  9. Changes to Terms
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to the App or website. Your continued use of the App after changes constitutes acceptance of the new Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  10. Governing Law
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  These Terms are governed by and construed in accordance with the laws of Canada, without regard to its conflict of law provisions. You agree to submit to the exclusive jurisdiction of the courts located in Canada.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  11. Severability
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  If any provision of these Terms is found to be invalid or unenforceable, that provision shall be severed, and the remaining provisions shall remain in full force and effect.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold mb-4">
                  12. Contact Us
                </h2>
                <p className="text-[#B3E5FC] leading-relaxed">
                  If you have questions about these Terms, please contact us at:
                </p>
                <div className="mt-4 p-6 bg-[#132F4C] rounded-lg border border-white/10">
                  <p className="text-[#B3E5FC]">support@lifemath.app</p>
                  <p className="text-[#B3E5FC]">The LifeMath App</p>
                  <p className="text-[#B3E5FC]">Canada</p>
                </div>
              </section>

              <div className="mt-12 p-6 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-lg">
                <p className="text-[#22C55E] font-semibold">
                  ✓ These Terms of Service comply with Apple App Store and Google Play Store requirements.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
