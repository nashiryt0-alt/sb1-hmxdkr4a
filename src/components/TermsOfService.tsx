import React from 'react';
import { X } from 'lucide-react';

interface TermsOfServiceProps {
  onClose: () => void;
}

export default function TermsOfService({ onClose }: TermsOfServiceProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-gray-800">
        <div className="sticky top-0 bg-gray-900 border-b border-gray-800 px-8 py-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-white">Terms of Service</h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-gray-300" />
          </button>
        </div>

        <div className="px-8 py-6 overflow-y-auto max-h-[calc(90vh-100px)]">
          <div className="space-y-6 text-gray-300">
            <p className="text-sm text-gray-400">Last updated: October 10, 2025</p>

            <section>
              <h3 className="text-xl font-semibold text-white mb-3">1. Agreement to Terms</h3>
              <p>
                By accessing or using NashWorks Digital services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using our services.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-white mb-3">2. Services</h3>
              <p className="mb-3">
                NashWorks Digital provides digital content creation services including:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Graphics design and creation</li>
                <li>Video editing and production</li>
                <li>Content strategy consultation</li>
                <li>Recording services</li>
                <li>Unlimited revisions and redesigns</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-white mb-3">3. Subscription Plans</h3>
              <p className="mb-3">
                Our services are offered on a subscription basis with various tiers. By subscribing, you agree to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Pay the applicable fees for your chosen plan</li>
                <li>Receive services according to your plan's specifications</li>
                <li>Provide necessary materials and information for project completion</li>
                <li>Communicate feedback within reasonable timeframes</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-white mb-3">4. Redesigns and Revisions</h3>
              <p>
                We offer unlimited redesigns and revisions as part of our service. However, revision requests must be reasonable and related to the original project scope. We reserve the right to decline requests that significantly deviate from the agreed-upon project parameters.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-white mb-3">5. Turnaround Times</h3>
              <p>
                Standard turnaround time is 6-48 hours depending on project complexity. Rush requests may be accommodated based on availability and may incur additional fees.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-white mb-3">6. Intellectual Property</h3>
              <p className="mb-3">
                Upon full payment:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>You receive full rights to the final deliverables</li>
                <li>We may showcase completed work in our portfolio unless otherwise agreed</li>
                <li>You retain ownership of all content and materials you provide</li>
                <li>We retain rights to our processes, methodologies, and templates</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-white mb-3">7. Payment Terms</h3>
              <p className="mb-3">
                Payment is required according to your subscription plan:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Weekly subscriptions are billed weekly in advance</li>
                <li>Monthly subscriptions are billed monthly in advance</li>
                <li>Failure to pay may result in service suspension</li>
                <li>Refunds are handled on a case-by-case basis</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-white mb-3">8. Cancellation</h3>
              <p>
                You may cancel your subscription at any time. Cancellation takes effect at the end of the current billing period. No partial refunds are provided for unused time within a billing period.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-white mb-3">9. Limitation of Liability</h3>
              <p>
                NashWorks Digital shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use our services.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-white mb-3">10. Referral Program</h3>
              <p>
                Our referral program offers rewards for successful referrals. Referral credits are applied according to program terms and cannot be exchanged for cash.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-white mb-3">11. Changes to Terms</h3>
              <p>
                We reserve the right to modify these terms at any time. We will notify active subscribers of material changes. Continued use of our services after changes constitutes acceptance of new terms.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-white mb-3">12. Contact</h3>
              <p>
                For questions about these Terms of Service, contact us at:
              </p>
              <p className="mt-2">
                <a href="mailto:support@nashworks.info" className="text-primary-400 hover:text-primary-300 transition-colors">
                  support@nashworks.info
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
