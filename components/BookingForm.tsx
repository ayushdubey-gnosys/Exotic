import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import DOMPurify from 'dompurify';
import { Loader2, CheckCircle, AlertCircle, User, Mail, Phone, Calendar, Clock, Car, MessageSquare, Wrench } from 'lucide-react';

const bookingSchema = z.object({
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
  preferredDate: z.string().min(1, 'Please select a preferred date'),
  preferredTime: z.string().min(1, 'Please select a preferred time'),
  carMake: z.string()
    .min(2, 'Car make is required')
    .max(50, 'Car make must be less than 50 characters'),
  carModel: z.string()
    .min(1, 'Car model is required')
    .max(50, 'Car model must be less than 50 characters'),
  message: z.string()
    .max(1000, 'Message must be less than 1000 characters')
    .optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  preselectedService?: string;
  onSuccess?: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ preselectedService, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      service: preselectedService || '',
      phone: '+91 '
    },
  });

  const onSubmit = async (data: BookingFormData) => {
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
        preferredDate: data.preferredDate,
        preferredTime: data.preferredTime,
        carMake: DOMPurify.sanitize(data.carMake.trim()),
        carModel: DOMPurify.sanitize(data.carModel.trim()),
        message: data.message ? DOMPurify.sanitize(data.message.trim()) : '',
        type: 'booking',
      };

      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sanitizedData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit booking');
      }

      setSubmitStatus('success');
      reset({ service: preselectedService || '', phone: '+91 ' });
      setTimeout(() => {
        if (onSuccess) onSuccess();
      }, 2000);
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage('Failed to submit booking. Please try again.');
      console.error('Booking submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    'Premium Detailing',
    'Ceramic Coating',
    'Paint Protection Film',
    'Interior Detailing',
    'Engine Bay Detailing',
    'Headlight Restoration',
    'Wheel & Tire Detail',
    'Custom Detailing Package',
  ];

  const timeSlots = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
  ];

  // Get minimum date (tomorrow)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="group">
          <label htmlFor="name" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Full Name <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors">
              <User className="w-5 h-5" />
            </div>
            <input
              type="text"
              id="name"
              {...register('name')}
              className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
                errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm`}
              placeholder="John Doe"
            />
          </div>
          {errors.name && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="group">
          <label htmlFor="email" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Email Address <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors">
              <Mail className="w-5 h-5" />
            </div>
            <input
              type="email"
              id="email"
              {...register('email')}
              className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
                errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm`}
              placeholder="john@example.com"
            />
          </div>
          {errors.email && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="group">
          <label htmlFor="phone" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Phone Number <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors">
              <Phone className="w-5 h-5" />
            </div>
            <input
              type="tel"
              id="phone"
              {...register('phone')}
              className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
                errors.phone ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm`}
              placeholder="+91 98765 43210"
            />
          </div>
          {errors.phone && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Service */}
        <div className="group">
          <label htmlFor="service" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Service <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors pointer-events-none">
              <Wrench className="w-5 h-5" />
            </div>
            <select
              id="service"
              {...register('service')}
              className={`w-full pl-12 pr-10 py-3.5 bg-zinc-900/50 border ${
                errors.service ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm appearance-none cursor-pointer`}
            >
              <option value="" className="bg-zinc-900">Select a service</option>
              {services.map((service) => (
                <option key={service} value={service} className="bg-zinc-900">
                  {service}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          {errors.service && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.service.message}
            </p>
          )}
        </div>

        {/* Preferred Date */}
        <div className="group">
          <label htmlFor="preferredDate" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Preferred Date <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors pointer-events-none">
              <Calendar className="w-5 h-5" />
            </div>
            <input
              type="date"
              id="preferredDate"
              min={minDate}
              {...register('preferredDate')}
              className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
                errors.preferredDate ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm cursor-pointer`}
            />
          </div>
          {errors.preferredDate && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.preferredDate.message}
            </p>
          )}
        </div>

        {/* Preferred Time */}
        <div className="group">
          <label htmlFor="preferredTime" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Preferred Time <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors pointer-events-none">
              <Clock className="w-5 h-5" />
            </div>
            <select
              id="preferredTime"
              {...register('preferredTime')}
              className={`w-full pl-12 pr-10 py-3.5 bg-zinc-900/50 border ${
                errors.preferredTime ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm appearance-none cursor-pointer`}
            >
              <option value="" className="bg-zinc-900">Select a time</option>
              {timeSlots.map((time) => (
                <option key={time} value={time} className="bg-zinc-900">
                  {time}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          {errors.preferredTime && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.preferredTime.message}
            </p>
          )}
        </div>

        {/* Car Make */}
        <div className="group">
          <label htmlFor="carMake" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Car Make <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors">
              <Car className="w-5 h-5" />
            </div>
            <input
              type="text"
              id="carMake"
              {...register('carMake')}
              className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
                errors.carMake ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm`}
              placeholder="Ferrari"
            />
          </div>
          {errors.carMake && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.carMake.message}
            </p>
          )}
        </div>

        {/* Car Model */}
        <div className="group">
          <label htmlFor="carModel" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Car Model <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors">
              <Car className="w-5 h-5" />
            </div>
            <input
              type="text"
              id="carModel"
              {...register('carModel')}
              className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
                errors.carModel ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm`}
              placeholder="488 GTB"
            />
          </div>
          {errors.carModel && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.carModel.message}
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="group">
        <label htmlFor="message" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
          Additional Notes (Optional)
        </label>
        <div className="relative">
          <div className="absolute left-4 top-4 text-gray-500 group-focus-within:text-brand-gold transition-colors">
            <MessageSquare className="w-5 h-5" />
          </div>
          <textarea
            id="message"
            rows={4}
            {...register('message')}
            className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
              errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
            } rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm resize-none`}
            placeholder="Any special requests or details about your vehicle..."
          />
        </div>
        {errors.message && (
          <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/40 rounded-xl text-green-400 backdrop-blur-sm animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="p-2 bg-green-500/20 rounded-lg">
            <CheckCircle className="w-5 h-5" />
          </div>
          <p className="font-medium">Booking submitted successfully! We'll contact you soon.</p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-red-500/10 to-rose-500/10 border border-red-500/40 rounded-xl text-red-400 backdrop-blur-sm animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="p-2 bg-red-500/20 rounded-lg">
            <AlertCircle className="w-5 h-5" />
          </div>
          <p className="font-medium">{errorMessage}</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="group relative w-full px-8 py-4 bg-gradient-to-r from-brand-gold via-brand-bronze to-brand-gold bg-size-200 bg-pos-0 hover:bg-pos-100 text-black font-bold rounded-xl transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-brand-gold/20 hover:shadow-xl hover:shadow-brand-gold/30 hover:scale-[1.02] disabled:hover:scale-100 overflow-hidden"
      >
        {/* Shimmer effect */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Processing Your Booking...</span>
          </>
        ) : (
          <>
            <span className="relative z-10">Book Your Appointment</span>
            <svg className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
};

export default BookingForm;
