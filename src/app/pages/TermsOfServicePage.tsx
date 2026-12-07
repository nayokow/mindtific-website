import { motion } from "motion/react";

export function TermsOfServicePage() {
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
              Terms of Service
            </h1>
            <p className="text-sm text-[#6B7280] mb-12">
              Last Updated: February 5, 2026
            </p>

            <div className="space-y-8 text-[#4B5563] leading-relaxed">
              <p>
                Welcome to Mindtific! By accessing our website (mindtific.com) or using our web application (app.mindtific.com), you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.
              </p>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">1. The Service</h2>
                <p>
                  Mindtific provides educational tools, resources, and "parenting scripts" designed to help parents develop soft skills in their children. We offer this through a combination of digital applications and physical products (booklets). We reserve the right to modify, suspend, or discontinue any part of the service at any time without notice.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">2. Accounts & Eligibility</h2>
                <p className="mb-3">
                  <span className="font-semibold text-[#2D3436]">Age:</span> You must be at least 18 years old to create an account. Our service is intended for use by parents and guardians, not directly by children under 13 without parental supervision.
                </p>
                <p>
                  <span className="font-semibold text-[#2D3436]">Security:</span> You are responsible for maintaining the confidentiality of your login details. You are responsible for all activities that occur under your account.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">3. Not Professional Advice</h2>
                <ul className="space-y-3 list-disc pl-5">
                  <li>Mindtific is an educational tool, not a medical or psychological service.</li>
                  <li>Our "Human Metrics" (e.g., Critical Thinking, EQ scores) are for educational tracking purposes only.</li>
                  <li>We do not provide medical diagnoses, psychological evaluations, or professional therapy.</li>
                  <li>Always seek the advice of a qualified professional regarding your child's health or development.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">4. Intellectual Property</h2>
                <p className="mb-3">
                  <span className="font-semibold text-[#2D3436]">Our Content:</span> All text, graphics, "Parent Scripts," code, and physical booklet designs are the property of Mindtific and are protected by copyright laws. You may not copy, resell, or redistribute our content without our permission.
                </p>
                <p>
                  <span className="font-semibold text-[#2D3436]">Your Data:</span> You retain ownership of the personal data you enter about yourself and your child. By using the app, you grant Mindtific a license to process this data to generate your insights and improve our AI models (anonymized).
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">5. User Conduct</h2>
                <p className="mb-3">You agree not to:</p>
                <ul className="space-y-3 list-disc pl-5">
                  <li>Use the service for any illegal purpose.</li>
                  <li>Attempt to hack, reverse engineer, or disrupt our servers.</li>
                  <li>Share your account credentials with multiple households (one account per household).</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">6. Limitation of Liability</h2>
                <ul className="space-y-3 list-disc pl-5">
                  <li>The service is provided on an "AS IS" and "AS AVAILABLE" basis.</li>
                  <li>Mindtific does not guarantee that the app will be error-free or uninterrupted.</li>
                  <li>To the fullest extent permitted by law, Mindtific shall not be liable for any indirect, incidental, or consequential damages arising from your use of the service.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">7. Subscriptions & Refunds</h2>
                <ul className="space-y-3 list-disc pl-5">
                  <li>Mindtific offers a 30-day free trial. No credit card required during the trial period.</li>
                  <li>If we charge a fee for the service (SaaS) or physical goods, terms of payment will be presented at checkout.</li>
                  <li>We reserve the right to change our pricing with reasonable notice.</li>
                  <li>Refunds are handled on a case-by-case basis.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">8. Governing Law</h2>
                <p>
                  These Terms shall be governed by the laws of Singapore, without regard to its conflict of law provisions.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#2D3436] mb-4">9. Contact Us</h2>
                <p>
                  If you have any questions about these Terms, please contact us at:{" "}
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
