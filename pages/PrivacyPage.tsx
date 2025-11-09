import React from 'react';
import SEO from '../components/SEO';

const PrivacyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Learn how Exotic Car Detailing Studio collects, uses, and protects your personal information. Our commitment to your privacy and data security."
        keywords="privacy policy, data protection, personal information, data security, privacy rights"
        url="https://exoticcarstudio.com/privacy"
      />
      <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
        <h1 className="text-4xl sm:text-5xl font-cinzel font-bold text-white mb-8">
          Privacy <span className="text-brand-gold">Policy</span>
        </h1>

        <div className="prose prose-invert prose-lg max-w-none">
          <div className="space-y-8 text-gray-300">
            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">1. Introduction</h2>
              <p className="leading-relaxed">
                At Exotic Car Detailing Studio, we are committed to protecting your privacy and ensuring the security
                of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard
                your information when you visit our website or use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">2. Information We Collect</h2>
              <p className="leading-relaxed mb-4">
                We collect information that you provide directly to us, including:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-white">Personal Information:</strong> Name, email address, phone number, and postal address</li>
                <li><strong className="text-white">Vehicle Information:</strong> Make, model, year, and registration details</li>
                <li><strong className="text-white">Payment Information:</strong> Billing details and transaction history</li>
                <li><strong className="text-white">Communication Data:</strong> Messages, inquiries, and feedback you send to us</li>
                <li><strong className="text-white">Technical Data:</strong> IP address, browser type, device information, and usage data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">3. How We Use Your Information</h2>
              <p className="leading-relaxed mb-4">
                We use the collected information for the following purposes:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>To provide, maintain, and improve our services</li>
                <li>To process bookings and transactions</li>
                <li>To communicate with you about services, appointments, and updates</li>
                <li>To send promotional materials and marketing communications (with your consent)</li>
                <li>To respond to your inquiries and customer service requests</li>
                <li>To analyze usage patterns and improve website functionality</li>
                <li>To detect, prevent, and address technical issues and fraudulent activity</li>
                <li>To comply with legal obligations and protect our rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">4. Information Sharing and Disclosure</h2>
              <p className="leading-relaxed mb-4">
                We do not sell your personal information. We may share your information in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-white">Service Providers:</strong> With third-party vendors who assist in operating our business</li>
                <li><strong className="text-white">Franchise Partners:</strong> With our franchise locations to fulfill services</li>
                <li><strong className="text-white">Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong className="text-white">Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">5. Data Security</h2>
              <p className="leading-relaxed mb-4">
                We implement appropriate technical and organizational measures to protect your personal information:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Secure servers and encrypted data transmission</li>
                <li>Access controls and authentication procedures</li>
                <li>Regular security assessments and updates</li>
                <li>Staff training on data protection and privacy</li>
              </ul>
              <p className="leading-relaxed mt-4">
                However, no method of transmission over the Internet is 100% secure. While we strive to protect
                your information, we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">6. Cookies and Tracking Technologies</h2>
              <p className="leading-relaxed mb-4">
                We use cookies and similar tracking technologies to enhance your experience:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-white">Essential Cookies:</strong> Required for website functionality</li>
                <li><strong className="text-white">Analytics Cookies:</strong> Help us understand how visitors use our site</li>
                <li><strong className="text-white">Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
              </ul>
              <p className="leading-relaxed mt-4">
                You can control cookies through your browser settings, but disabling them may affect website functionality.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">7. Your Rights and Choices</h2>
              <p className="leading-relaxed mb-4">
                You have the following rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-white">Access:</strong> Request a copy of the personal information we hold about you</li>
                <li><strong className="text-white">Correction:</strong> Request correction of inaccurate or incomplete information</li>
                <li><strong className="text-white">Deletion:</strong> Request deletion of your personal information (subject to legal obligations)</li>
                <li><strong className="text-white">Opt-out:</strong> Unsubscribe from marketing communications at any time</li>
                <li><strong className="text-white">Data Portability:</strong> Request your data in a structured, machine-readable format</li>
                <li><strong className="text-white">Object:</strong> Object to processing of your information for certain purposes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">8. Children's Privacy</h2>
              <p className="leading-relaxed">
                Our services are not directed to individuals under the age of 18. We do not knowingly collect
                personal information from children. If you become aware that a child has provided us with personal
                information, please contact us.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">9. Third-Party Links</h2>
              <p className="leading-relaxed">
                Our website may contain links to third-party websites. We are not responsible for the privacy
                practices of these external sites. We encourage you to review their privacy policies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">10. Data Retention</h2>
              <p className="leading-relaxed">
                We retain your personal information for as long as necessary to fulfill the purposes outlined in
                this policy, unless a longer retention period is required by law. When we no longer need your
                information, we will securely delete or anonymize it.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">11. Changes to This Policy</h2>
              <p className="leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting
                the new policy on this page and updating the "Last Updated" date. Continued use of our services
                after changes constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">12. Contact Us</h2>
              <p className="leading-relaxed mb-4">
                If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:
              </p>
              <div className="bg-brand-gray/30 p-6 rounded-lg border border-brand-bronze/20">
                <p className="mb-2"><strong className="text-brand-gold">Address:</strong> Exotic Car Detailing Studio, near Bopal, opposite Kia Showroom, Jaldhara1, Bopal, Ahmedabad, Gujarat 380058</p>
                <p className="mb-2"><strong className="text-brand-gold">Phone:</strong> +91 91049 10050 / +91 85111 96964</p>
                <p><strong className="text-brand-gold">Email:</strong> contact@exoticcarstudio.com</p>
              </div>
            </section>

            <section className="pt-8 border-t border-brand-bronze/20">
              <p className="text-sm text-gray-400">
                Last Updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </section>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default PrivacyPage;
