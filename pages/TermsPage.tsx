import React from 'react';
import SEO from '../components/SEO';

const TermsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms & Conditions"
        description="Read the terms and conditions for using Exotic Car Detailing Studio services. Information about bookings, payments, warranties, liability, and policies."
        keywords="terms and conditions, service terms, car detailing policies, warranty terms, booking policies"
        url="https://exoticcarstudio.com/terms"
      />
      <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
        <h1 className="text-4xl sm:text-5xl font-cinzel font-bold text-white mb-8">
          Terms & <span className="text-brand-gold">Conditions</span>
        </h1>

        <div className="prose prose-invert prose-lg max-w-none">
          <div className="space-y-8 text-gray-300">
            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">1. Introduction</h2>
              <p className="leading-relaxed">
                Welcome to Exotic Car Detailing Studio. These terms and conditions outline the rules and regulations
                for the use of our services and website. By accessing this website and using our services, we assume
                you accept these terms and conditions. Do not continue to use Exotic Car Detailing Studio's services
                if you do not agree to all of the terms and conditions stated on this page.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">2. Services</h2>
              <p className="leading-relaxed mb-4">
                Exotic Car Detailing Studio provides professional car detailing, ceramic coating, paint protection,
                and related automotive care services. All services are subject to availability and scheduling.
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Services must be booked in advance through our booking system or by contacting us directly</li>
                <li>Service prices are subject to change and will be confirmed at the time of booking</li>
                <li>Additional charges may apply for vehicles requiring extra work beyond the standard service scope</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">3. Booking and Payment</h2>
              <p className="leading-relaxed mb-4">
                All bookings are subject to confirmation. Payment terms will be communicated at the time of booking.
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>A deposit may be required to confirm your booking</li>
                <li>Cancellations must be made at least 48 hours in advance for a full refund</li>
                <li>Late cancellations or no-shows may result in forfeiture of the deposit</li>
                <li>We accept various payment methods including cash, card, and digital payments</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">4. Warranty and Guarantee</h2>
              <p className="leading-relaxed mb-4">
                We stand behind the quality of our work. Warranty terms vary by service:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Ceramic coating services come with warranty periods as specified in the service package</li>
                <li>Paint protection film (PPF) includes manufacturer warranty</li>
                <li>Warranty coverage is subject to proper vehicle maintenance and care</li>
                <li>Warranty claims must be submitted in writing within the warranty period</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">5. Liability</h2>
              <p className="leading-relaxed mb-4">
                While we take utmost care in handling your vehicle, the following limitations apply:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>We are not responsible for pre-existing damage to your vehicle</li>
                <li>Any damage discovered during service will be documented and communicated</li>
                <li>We maintain comprehensive insurance for vehicles in our care</li>
                <li>Claims for damage must be reported immediately upon vehicle collection</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">6. Intellectual Property</h2>
              <p className="leading-relaxed">
                All content on this website, including text, graphics, logos, and images, is the property of
                Exotic Car Detailing Studio and is protected by copyright laws. Unauthorized use is prohibited.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">7. Privacy</h2>
              <p className="leading-relaxed">
                Your privacy is important to us. Please refer to our Privacy Policy for information on how we
                collect, use, and protect your personal information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">8. Franchise Terms</h2>
              <p className="leading-relaxed mb-4">
                For those interested in franchise opportunities:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Franchise agreements are subject to separate terms and conditions</li>
                <li>Investment requirements and support terms will be provided upon inquiry</li>
                <li>Franchise locations must meet our brand standards and requirements</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">9. Modifications</h2>
              <p className="leading-relaxed">
                Exotic Car Detailing Studio reserves the right to modify these terms and conditions at any time.
                Changes will be effective immediately upon posting to this website. Continued use of our services
                constitutes acceptance of modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">10. Contact Information</h2>
              <p className="leading-relaxed mb-4">
                For questions about these terms and conditions, please contact us:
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

export default TermsPage;
