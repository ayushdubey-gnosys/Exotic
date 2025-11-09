import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import DOMPurify from 'dompurify';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { PhoneIcon, MailIcon, ClockIcon } from './icons';

const contactSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  email: z.string()
    .email('Please enter a valid email address')
    .max(100, 'Email must be less than 100 characters'),
  phone: z.string()
    .regex(/^[\d\s\-\+\(\)]{10,}$/, 'Please enter a valid phone number'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must be less than 1000 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      // Sanitize all string inputs
      const sanitizedData = {
        name: DOMPurify.sanitize(data.name.trim()),
        email: DOMPurify.sanitize(data.email.trim()),
        phone: DOMPurify.sanitize(data.phone.trim()),
        service: DOMPurify.sanitize(data.service),
        message: DOMPurify.sanitize(data.message.trim()),
        type: 'contact',
      };

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sanitizedData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSubmitStatus('success');
      reset();
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage('Failed to send message. Please try again.');
      console.error('Contact form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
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
                  <p className="text-brand-light-gray">
                    <a href="tel:+919104910050" className="hover:text-brand-gold transition-colors">+91 91049 10050</a>
                  </p>
                  <p className="text-brand-light-gray">
                    <a href="tel:+918511196964" className="hover:text-brand-gold transition-colors">+91 85111 96964</a>
                  </p>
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

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                {...register('name')}
                className={`w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border ${
                  errors.name ? 'border-red-500' : 'border-brand-bronze/20'
                } rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            <div>
              <input
                type="email"
                placeholder="Your Email"
                {...register('email')}
                className={`w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border ${
                  errors.email ? 'border-red-500' : 'border-brand-bronze/20'
                } rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div>
              <input
                type="tel"
                placeholder="Your Phone"
                {...register('phone')}
                className={`w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border ${
                  errors.phone ? 'border-red-500' : 'border-brand-bronze/20'
                } rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300`}
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <select
                {...register('service')}
                className={`w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border ${
                  errors.service ? 'border-red-500' : 'border-brand-bronze/20'
                } rounded-2xl text-white focus:outline-none focus:border-brand-bronze/50 transition-all duration-300`}
              >
                <option value="">Select Service</option>
                <option value="ceramic">Ceramic Coating</option>
                <option value="ppf">Paint Protection Film</option>
                <option value="detailing">Full Detailing</option>
                <option value="washing">Car Washing</option>
              </select>
              {errors.service && (
                <p className="mt-1 text-sm text-red-500">{errors.service.message}</p>
              )}
            </div>

            <div>
              <textarea
                placeholder="Your Message"
                rows={4}
                {...register('message')}
                className={`w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border ${
                  errors.message ? 'border-red-500' : 'border-brand-bronze/20'
                } rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300 resize-none`}
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
              )}
            </div>

            {submitStatus === 'success' && (
              <div className="flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/50 rounded-2xl text-green-500">
                <CheckCircle className="w-5 h-5" />
                <p>Message sent successfully! We'll contact you soon.</p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/50 rounded-2xl text-red-500">
                <AlertCircle className="w-5 h-5" />
                <p>{errorMessage}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-black transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending...
                </>
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
