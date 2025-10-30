
import React from 'react';
import { LeafIcon, SparklesIcon, ShieldCheckIcon, ClockIcon } from './icons';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  image: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, image }) => {
  return (
    <div className="relative group rounded-3xl overflow-hidden shadow-lg h-80 animate-fade-in-up">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6 text-white">
        <div className="absolute top-6 left-6 bg-black/50 p-3 rounded-xl backdrop-blur-sm border border-white/10">
            {icon}
        </div>
        <div className="absolute bottom-6 left-6">
            <h3 className="text-2xl font-bold font-orbitron">{title}</h3>
            <p className="mt-2 text-sm text-gray-300 max-w-xs">{description}</p>
        </div>
      </div>
    </div>
  );
};

const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <LeafIcon className="h-6 w-6 text-white" />,
      title: 'Eco-Friendly Products',
      description: 'We use high-quality, biodegradable products that are safe for your car and the planet.',
      image: 'https://picsum.photos/seed/carseat/400/600',
    },
    {
      icon: <SparklesIcon className="h-6 w-6 text-white" />,
      title: 'Attention to Detail',
      description: 'We clean every inch, inside and out, ensuring a flawless finish.',
      image: 'https://picsum.photos/seed/carwash/400/600',
    },
    {
      icon: <ShieldCheckIcon className="h-6 w-6 text-white" />,
      title: 'Long-Lasting Protection',
      description: 'Our ceramic coatings provide durable protection against the elements.',
      image: 'https://picsum.photos/seed/carpaint/400/600',
    },
    {
      icon: <ClockIcon className="h-6 w-6 text-white" />,
      title: 'Convenient & Fast',
      description: 'We value your time, providing efficient service without compromising quality.',
      image: 'https://picsum.photos/seed/carwheel/400/600',
    },
  ];

  return (
    <section className="py-20 sm:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block border border-gray-700 rounded-full px-4 py-1.5 text-sm text-gray-300 mb-4">
            Why Choose Autozen Detailing?
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-orbitron font-bold text-white tracking-tight">
            Unparalleled Quality, <br /> Every Time
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
