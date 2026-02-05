import { motion } from "motion/react";

export function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <section className="pt-24 md:pt-32 pb-16 md:pb-24">
        <div className="max-w-[800px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-[#2D3436] mb-4">
              Privacy Policy
            </h1>
            <p className="text-sm text-[#6B7280] mb-12">
              Last Updated: January 1, 2026
            </p>

            <div className="space-y-8 text-[#4B5563] leading-relaxed">
              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">1. The Short Version</h2>
                <p>
                  At Mindtific, we respect your family's privacy. We collect only the information necessary to provide our "Parent OS" service and deliver your physical booklets. We do not sell your data to advertisers.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">2. Information We Collect</h2>
                <p className="mb-4">We collect two types of information:</p>

                <h3 className="text-lg font-semibold text-[#2D3436] mb-3">Information You Give Us:</h3>
                <ul className="space-y-3 list-disc pl-5 mb-6">
                  <li><span className="font-semibold text-[#2D3436]">Account Data:</span> Your name, email address, and password.</li>
                  <li><span className="font-semibold text-[#2D3436]">Child Profile Data:</span> To generate relevant "Parent Scripts," you may provide your child's first name (or nickname), age, and specific interests (e.g., "likes cars").</li>
                  <li><span className="font-semibold text-[#2D3436]">Survey/Journal Entries:</span> Any notes or observations you input into the app regarding your child's progress.</li>
                </ul>

                <h3 className="text-lg font-semibold text-[#2D3436] mb-3">Usage Data:</h3>
                <p>
                  We automatically collect basic technical data (IP address, browser type, device type) to help us understand how our website and app are being used.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">3. How We Use Your Data</h2>
                <p className="mb-3">We use this information to:</p>
                <ul className="space-y-3 list-disc pl-5">
                  <li>Generate personalized "Nudges" and scripts for you.</li>
                  <li>Ship physical products (Adventure Booklets) to your address.</li>
                  <li>Improve our AI models and curriculum (using anonymized data).</li>
                  <li>Send you service updates or support emails.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">4. Third-Party Services</h2>
                <p className="mb-3">
                  We are a small startup, so we use trusted third-party services to help run our business. We may share data with:
                </p>
                <ul className="space-y-3 list-disc pl-5">
                  <li><span className="font-semibold text-[#2D3436]">Hosting & Infrastructure:</span> (e.g., Vercel, Bluehost) to keep the site online.</li>
                  <li><span className="font-semibold text-[#2D3436]">Email Services:</span> (e.g., Resend, Zoho) to send you updates.</li>
                  <li><span className="font-semibold text-[#2D3436]">Analytics:</span> To see which features are popular.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">5. Data Security</h2>
                <p>
                  We use industry-standard security measures (like encryption) to protect your information. However, no method of transmission over the internet is 100% secure, so we cannot guarantee absolute security.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">6. Children's Privacy</h2>
                <p>
                  Our service is directed to parents, not children. We do not knowingly collect personal information directly from children under 13. All data regarding children is provided solely by the parent or guardian. If you believe we have inadvertently collected data from a child, please contact us to delete it.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">7. Your Rights</h2>
                <p>
                  You can request to delete your account and all associated data at any time. Simply email us, and we will wipe your information from our active databases.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">8. Changes to This Policy</h2>
                <p>
                  We may update this policy as our startup grows. If we make significant changes, we will notify you via email or a notice on our website.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">9. Contact Us</h2>
                <p>
                  If you have any questions about how we handle your data, please reach out:
                </p>
                <p className="mt-3">
                  <span className="font-semibold text-[#2D3436]">Mindtific Email: </span>
                  <a href="mailto:hello@mindtific.com" className="text-[#152A6E] font-semibold hover:underline">
                    hello@mindtific.com
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
