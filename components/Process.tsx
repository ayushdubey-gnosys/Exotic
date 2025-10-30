import React, { useState } from 'react';
import { CarIcon, PlusIcon } from './icons';

const processSteps = [
    {
        title: "01. Consultation & Booking",
        content: "Schedule your private consultation online or via phone. We discuss your vehicle's specific needs and your desired outcome."
    },
    {
        title: "02. Vehicle Inspection & Strategy",
        content: "Our experts perform a thorough inspection and devise a bespoke service plan for your vehicle."
    },
    {
        title: "03. Service in Action",
        content: "Our master detailers execute the plan, using top-tier equipment and products to deliver exceptional results."
    },
    {
        title: "04. Final Review & Delivery",
        content: "We conduct a final quality check under specialized lighting to ensure perfection before handover."
    }
];

const Process: React.FC = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };
    
    return (
        <section className="py-20 sm:py-24 lg:py-32 bg-brand-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-fade-in-up">
                        <img src="https://picsum.photos/seed/process/800/1000" alt="Car wash process" className="rounded-lg w-full object-cover"/>
                    </div>
                    <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <div className="flex items-center gap-3 text-brand-gold mb-4">
                            <CarIcon className="h-5 w-5"/>
                            <span className="font-semibold text-sm tracking-widest">OUR PROCESS</span>
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight mb-6">
                            A METICULOUS PROCESS FOR FLAWLESS RESULTS
                        </h2>
                        <p className="text-brand-light-gray mb-8">
                            From consultation to completion, our process is transparent, thorough, and tailored to you. Here's how our studio delivers a world-class experience every time.
                        </p>
                        <div className="space-y-4">
                            {processSteps.map((step, index) => (
                                <div key={index} className="border-b border-gray-700 pb-4">
                                    <button onClick={() => toggleAccordion(index)} className="w-full flex justify-between items-center text-left py-2">
                                        <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                                        <div className="w-6 h-6 flex-shrink-0">
                                            <PlusIcon className={`h-6 w-6 text-brand-gold transition-transform duration-500 ease-in-out ${openIndex === index ? 'rotate-[135deg]' : ''}`} />
                                        </div>
                                    </button>
                                    <div className={`transition-all duration-500 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                                        <p className="pt-4 text-brand-light-gray">{step.content}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;