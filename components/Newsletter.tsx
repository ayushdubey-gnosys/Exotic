import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import DOMPurify from 'dompurify';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const newsletterSchema = z.object({
  email: z.string()
    .email('Please enter a valid email address')
    .max(100, 'Email must be less than 100 characters'),
});

type NewsletterFormData = z.infer<typeof newsletterSchema>;

const Newsletter: React.FC = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<NewsletterFormData>({
        resolver: zodResolver(newsletterSchema),
    });

    const onSubmit = async (data: NewsletterFormData) => {
        setIsSubmitting(true);
        setSubmitStatus('idle');
        setErrorMessage('');

        try {
            const sanitizedData = {
                email: DOMPurify.sanitize(data.email.trim()),
                type: 'newsletter',
            };

            const response = await fetch('/api/newsletter', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(sanitizedData),
            });

            if (!response.ok) {
                throw new Error('Failed to subscribe');
            }

            setSubmitStatus('success');
            reset();
            setTimeout(() => setSubmitStatus('idle'), 5000);
        } catch (error) {
            setSubmitStatus('error');
            setErrorMessage('Failed to subscribe. Please try again.');
            console.error('Newsletter subscription error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="relative py-20 sm:py-24 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-black to-zinc-900"></div>
            <div className="absolute inset-0">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl"></div>
            </div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl font-cinzel font-bold text-white tracking-tight mb-4">
                        GET EXCLUSIVE OFFERS AND CAR TIPS
                    </h2>
                    <p className="text-brand-light-gray mb-8">
                        Join our newsletter to receive the latest updates, maintenance tips, and exclusive offers straight to your inbox. Stay ahead in car care and never miss a deal!
                    </p>
                    <form onSubmit={handleSubmit(onSubmit)} className="max-w-lg mx-auto space-y-4">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex-grow">
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    {...register('email')}
                                    className={`w-full bg-white/10 border ${
                                        errors.email ? 'border-red-500' : 'border-gray-600'
                                    } rounded-md p-3 text-white placeholder-brand-light-gray focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all duration-300`}
                                />
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-500 text-left">{errors.email.message}</p>
                                )}
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-brand-gold text-black font-semibold py-3 px-6 rounded-md hover:bg-brand-gold/80 transition-colors transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 whitespace-nowrap"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Subscribing...
                                    </>
                                ) : (
                                    'Subscribe Now'
                                )}
                            </button>
                        </div>

                        {submitStatus === 'success' && (
                            <div className="flex items-center gap-2 p-3 bg-green-500/10 border border-green-500/50 rounded-md text-green-500">
                                <CheckCircle className="w-5 h-5" />
                                <p>Successfully subscribed! Check your email.</p>
                            </div>
                        )}

                        {submitStatus === 'error' && (
                            <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/50 rounded-md text-red-500">
                                <AlertCircle className="w-5 h-5" />
                                <p>{errorMessage}</p>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;