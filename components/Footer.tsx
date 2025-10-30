import React from 'react';
import { MailIcon, PhoneIcon, MapPinIcon, FacebookIcon, TwitterIcon, InstagramIcon } from './icons';

const Footer: React.FC = () => {
    const quickLinks = ['Home', 'About Us', 'Services', 'Gallery', 'Pricing', 'Contact Us'];
    const serviceLinks = ['Paint Protection', 'Ceramic Coating', 'Enhancement Detail', 'Interior Restoration', 'Wheels & Brakes', 'Bespoke Services'];

    return (
        <footer className="bg-black border-t border-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <a href="#" className="flex items-center gap-2 text-white mb-6">
                            <div className="flex flex-col items-start leading-none border-l-2 border-r-2 border-brand-gold px-2">
                                <span className="font-cinzel font-bold text-2xl tracking-[0.2em] text-brand-gold">EXOTIC CAR</span>
                                <span className="text-xs tracking-[0.1em] text-brand-silver -mt-1">DETAILING STUDIO</span>
                            </div>
                        </a>
                        <p className="text-brand-light-gray pr-8">
                           The pinnacle of automotive care, dedicated to preserving and enhancing the world's most exceptional vehicles through meticulous craftsmanship and cutting-edge technology.
                        </p>
                        <div className="flex items-center gap-4 mt-6">
                            <a href="#" className="text-brand-light-gray hover:text-white transition-colors"><FacebookIcon className="h-5 w-5" /></a>
                            <a href="#" className="text-brand-light-gray hover:text-white transition-colors"><TwitterIcon className="h-5 w-5" /></a>
                            <a href="#" className="text-brand-light-gray hover:text-white transition-colors"><InstagramIcon className="h-5 w-5" /></a>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className="text-lg font-semibold text-white mb-4 font-cinzel">QUICK LINKS</h3>
                        <ul className="space-y-3">
                            {quickLinks.map(link => (
                                <li key={link}>
                                    <a href="#" className="text-brand-light-gray hover:text-white transition-colors text-sm">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h3 className="text-lg font-semibold text-white mb-4 font-cinzel">SERVICES</h3>
                         <ul className="space-y-3">
                            {serviceLinks.map(link => (
                                <li key={link}>
                                    <a href="#" className="text-brand-light-gray hover:text-white transition-colors text-sm">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                         <h3 className="text-lg font-semibold text-white mb-4 font-cinzel">CONTACT INFO</h3>
                         <ul className="space-y-4 text-brand-light-gray text-sm">
                             <li className="flex items-start">
                                 <MapPinIcon className="h-5 w-5 mt-1 mr-3 flex-shrink-0 text-brand-gold"/>
                                 <span>123 Luxe Ave, New York, NY</span>
                             </li>
                             <li className="flex items-center">
                                 <PhoneIcon className="h-5 w-5 mr-3 flex-shrink-0 text-brand-gold"/>
                                 <a href="tel:+18001234567" className="hover:text-white transition-colors">+1(800)123-4567</a>
                             </li>
                              <li className="flex items-center">
                                 <MailIcon className="h-5 w-5 mr-3 flex-shrink-0 text-brand-gold"/>
                                 <a href="mailto:contact@exoticcarstudio.com" className="hover:text-white transition-colors">contact@exoticcarstudio.com</a>
                             </li>
                         </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Exotic Car Detailing Studio. All Rights Reserved.</p>
                     <p>Terms & Conditions | Privacy Policy</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;