import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import DOMPurify from 'dompurify';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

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
      reset();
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
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-brand-light-gray mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            {...register('name')}
            className={`w-full px-4 py-3 bg-brand-dark border ${
              errors.name ? 'border-red-500' : 'border-brand-gold/30'
            } rounded-lg text-white focus:outline-none focus:border-brand-gold transition-colors`}
            placeholder="John Doe"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-brand-light-gray mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            {...register('email')}
            className={`w-full px-4 py-3 bg-brand-dark border ${
              errors.email ? 'border-red-500' : 'border-brand-gold/30'
            } rounded-lg text-white focus:outline-none focus:border-brand-gold transition-colors`}
            placeholder="john@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-brand-light-gray mb-2">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            {...register('phone')}
            className={`w-full px-4 py-3 bg-brand-dark border ${
              errors.phone ? 'border-red-500' : 'border-brand-gold/30'
            } rounded-lg text-white focus:outline-none focus:border-brand-gold transition-colors`}
            placeholder="+1 (555) 123-4567"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
          )}
        </div>

        {/* Service */}
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-brand-light-gray mb-2">
            Service <span className="text-red-500">*</span>
          </label>
          <select
            id="service"
            {...register('service')}
            className={`w-full px-4 py-3 bg-brand-dark border ${
              errors.service ? 'border-red-500' : 'border-brand-gold/30'
            } rounded-lg text-white focus:outline-none focus:border-brand-gold transition-colors`}
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1 text-sm text-red-500">{errors.service.message}</p>
          )}
        </div>

        {/* Preferred Date */}
        <div>
          <label htmlFor="preferredDate" className="block text-sm font-medium text-brand-light-gray mb-2">
            Preferred Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            id="preferredDate"
            min={minDate}
            {...register('preferredDate')}
            className={`w-full px-4 py-3 bg-brand-dark border ${
              errors.preferredDate ? 'border-red-500' : 'border-brand-gold/30'
            } rounded-lg text-white focus:outline-none focus:border-brand-gold transition-colors`}
          />
          {errors.preferredDate && (
            <p className="mt-1 text-sm text-red-500">{errors.preferredDate.message}</p>
          )}
        </div>

        {/* Preferred Time */}
        <div>
          <label htmlFor="preferredTime" className="block text-sm font-medium text-brand-light-gray mb-2">
            Preferred Time <span className="text-red-500">*</span>
          </label>
          <select
            id="preferredTime"
            {...register('preferredTime')}
            className={`w-full px-4 py-3 bg-brand-dark border ${
              errors.preferredTime ? 'border-red-500' : 'border-brand-gold/30'
            } rounded-lg text-white focus:outline-none focus:border-brand-gold transition-colors`}
          >
            <option value="">Select a time</option>
            {timeSlots.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="mt-1 text-sm text-red-500">{errors.preferredTime.message}</p>
          )}
        </div>

        {/* Car Make */}
        <div>
          <label htmlFor="carMake" className="block text-sm font-medium text-brand-light-gray mb-2">
            Car Make <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="carMake"
            {...register('carMake')}
            className={`w-full px-4 py-3 bg-brand-dark border ${
              errors.carMake ? 'border-red-500' : 'border-brand-gold/30'
            } rounded-lg text-white focus:outline-none focus:border-brand-gold transition-colors`}
            placeholder="Ferrari"
          />
          {errors.carMake && (
            <p className="mt-1 text-sm text-red-500">{errors.carMake.message}</p>
          )}
        </div>

        {/* Car Model */}
        <div>
          <label htmlFor="carModel" className="block text-sm font-medium text-brand-light-gray mb-2">
            Car Model <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="carModel"
            {...register('carModel')}
            className={`w-full px-4 py-3 bg-brand-dark border ${
              errors.carModel ? 'border-red-500' : 'border-brand-gold/30'
            } rounded-lg text-white focus:outline-none focus:border-brand-gold transition-colors`}
            placeholder="488 GTB"
          />
          {errors.carModel && (
            <p className="mt-1 text-sm text-red-500">{errors.carModel.message}</p>
          )}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-brand-light-gray mb-2">
          Additional Notes (Optional)
        </label>
        <textarea
          id="message"
          rows={4}
          {...register('message')}
          className={`w-full px-4 py-3 bg-brand-dark border ${
            errors.message ? 'border-red-500' : 'border-brand-gold/30'
          } rounded-lg text-white focus:outline-none focus:border-brand-gold transition-colors resize-none`}
          placeholder="Any special requests or details about your vehicle..."
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
        )}
      </div>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <div className="flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/50 rounded-lg text-green-500">
          <CheckCircle className="w-5 h-5" />
          <p>Booking submitted successfully! We'll contact you soon.</p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500">
          <AlertCircle className="w-5 h-5" />
          <p>{errorMessage}</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full px-8 py-4 bg-brand-gold text-brand-dark font-semibold rounded-lg hover:bg-brand-bronze transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Submitting...
          </>
        ) : (
          'Book Appointment'
        )}
      </button>
    </form>
  );
};

export default BookingForm;
