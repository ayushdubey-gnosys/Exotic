import React, { useState } from 'react';
import { PhoneIcon, MailIcon, ClockIcon } from './icons';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you soon.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden bg-brand-dark">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-brand-dark to-black" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-cinzel font-bold mb-6 text-brand-bronze">
            Contact Us
          </h2>
          <p className="text-xl text-brand-light-gray max-w-2xl mx-auto">
            Get in touch with our team for premium car detailing services
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div className="p-6 bg-gradient-to-br from-brand-gray/80 to-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl">
              <div className="flex items-start gap-4">
                <PhoneIcon className="h-6 w-6 text-brand-gold mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                  <p className="text-brand-light-gray">+1 800 123 4567</p>
                  <p className="text-brand-light-gray">+91 98765 43210</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-brand-gray/80 to-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl">
              <div className="flex items-start gap-4">
                <MailIcon className="h-6 w-6 text-brand-gold mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                  <p className="text-brand-light-gray">contact@exoticcarstudio.com</p>
                  <p className="text-brand-light-gray">support@exoticcarstudio.com</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-brand-gray/80 to-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl">
              <div className="flex items-start gap-4">
                <ClockIcon className="h-6 w-6 text-brand-gold mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Working Hours</h3>
                  <p className="text-brand-light-gray">Monday - Saturday: 09:00 AM - 6:00 PM</p>
                  <p className="text-brand-light-gray">Sunday: By Appointment Only</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300"
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300"
              />
            </div>

            <div>
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300"
              />
            </div>

            <div>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl text-white focus:outline-none focus:border-brand-bronze/50 transition-all duration-300"
              >
                <option value="">Select Service</option>
                <option value="ceramic">Ceramic Coating</option>
                <option value="ppf">Paint Protection Film</option>
                <option value="detailing">Full Detailing</option>
                <option value="washing">Car Washing</option>
              </select>
            </div>

            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                required
                className="w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-black transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/50"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
