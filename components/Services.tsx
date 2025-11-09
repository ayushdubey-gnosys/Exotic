
import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ title, description, image, cta, bgColor, textColor, large = false }: { title: string, description: string, image?: string, cta: string, bgColor: string, textColor: string, large?: boolean }) => (
  <div className={`rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:scale-105 group ${large ? 'md:col-span-2' : ''}`}>
    <div className={`p-8 sm:p-10 flex flex-col md:flex-row gap-8 items-center ${bgColor} ${textColor}`}>
      <div className="md:w-1/2 flex-shrink-0">
        <h3 className="font-orbitron text-3xl sm:text-4xl font-bold leading-tight">{title}</h3>
        <p className="mt-4 text-base sm:text-lg opacity-80">{description}</p>
        <Link to="/contact" className={`inline-block mt-8 px-6 py-3 font-semibold rounded-lg transition-colors duration-300 ${textColor === 'text-white' ? 'bg-white/10 hover:bg-white/20' : 'bg-black/10 hover:bg-black/20'}`}>
          {cta}
        </Link>
      </div>
      {image && <div className="md:w-1/2 h-64 md:h-auto self-stretch">
        <img src={image} alt={title} className="w-full h-full object-cover rounded-2xl"/>
      </div>}
    </div>
  </div>
);


const Services: React.FC = () => {
    return (
        <section className="py-20 sm:py-24 lg:py-32 bg-brand-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-block bg-gray-800 rounded-full px-4 py-1.5 text-sm text-gray-300 mb-4">
                        Our Professional Car Wash & Detailing Services
                    </div>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-orbitron font-bold text-white tracking-tight">Comprehensive Care, Tailored for You</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-brand-gray p-8 rounded-3xl flex flex-col md:flex-row gap-8 items-center shadow-lg animate-fade-in-up">
                        <div className="md:w-1/2">
                            <img src="https://picsum.photos/seed/carpolish/600/400" alt="Car Polishing" className="rounded-2xl w-full h-full object-cover"/>
                        </div>
                        <div className="md:w-1/2">
                            <h3 className="font-orbitron text-2xl sm:text-3xl font-bold text-white">Exterior Hand Wash & Wax</h3>
                            <p className="mt-4 text-gray-300">Bring back that dazzling showroom shine with our premium detailing services. We specialize in rejuvenating your vehicle's appearance, ensuring it looks as good as new.</p>
                            <Link to="/contact" className="inline-block mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-black hover:bg-gray-900 transition-all duration-300 rounded-lg border border-gray-700">
                                Book Now
                            </Link>
                        </div>
                    </div>
                    
                    <ServiceCard 
                        title="Interior Deep Cleaning" 
                        description="Say goodbye to dust, stains & odors." 
                        image="https://picsum.photos/seed/carinterior/600/400"
                        cta="Book Now"
                        bgColor="bg-brand-red"
                        textColor="text-white"
                    />

                    <ServiceCard 
                        title="Paint Correction & Ceramic Coating" 
                        description="Protect your vehicle's finish." 
                        image="https://picsum.photos/seed/carcoating/600/400"
                        cta="Book Now"
                        bgColor="bg-brand-gray"
                        textColor="text-white"
                        large={true}
                    />
                </div>
            </div>
        </section>
    );
};

export default Services;
