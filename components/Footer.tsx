import React from 'react';
import { Link } from 'react-router-dom';
import { MailIcon, PhoneIcon, MapPinIcon, FacebookIcon, TwitterIcon, InstagramIcon } from './icons';

const Footer: React.FC = () => {
    const quickLinks = [
        { name: 'Home', href: '/' },
        { name: 'Products', href: '/products' },
        { name: 'Services', href: '/services' },
        { name: 'Gallery', href: '/gallery' },
        { name: 'Franchise', href: '/franchise' },
        { name: 'Contact', href: '/contact' }
    ];
    const serviceLinks = [
        { name: 'Ceramic Coating', href: '/services#ceramic' },
        { name: 'Paint Protection Film', href: '/services#ppf' },
        { name: 'Graphene Coating', href: '/services#graphene' },
        { name: 'Premium Detailing', href: '/services#detailing' },
        { name: 'Interior Protection', href: '/services#interior' },
        { name: 'Maintenance Wash', href: '/services#wash' }
    ];

    return (
        <footer className="relative border-t border-brand-bronze/20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <Link to="/" className="flex items-center gap-2 text-white mb-6">
                            <div className="flex flex-col items-start leading-none">
                                <span className="font-cinzel font-bold text-2xl tracking-[0.2em] text-brand-gold">EXOTIC CAR</span>
                                <span className="text-xs tracking-[0.1em] text-brand-silver -mt-1">DETAILING STUDIO</span>
                                <span className="text-[11px] tracking-[0.05em] text-brand-gold/70 italic mt-1">
                                    We detail with passion
                                </span>
                            </div>
                        </Link>
                        <p className="text-brand-light-gray pr-8">
                           The pinnacle of automotive care, dedicated to preserving and enhancing the world's most exceptional vehicles through meticulous craftsmanship and cutting-edge technology.
                        </p>
                        <div className="flex items-center gap-4 mt-6">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-gray/50 rounded-full border border-brand-bronze/20 text-brand-light-gray hover:text-brand-gold hover:border-brand-bronze transition-all duration-300 hover:scale-110">
                                <FacebookIcon className="h-5 w-5" />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-gray/50 rounded-full border border-brand-bronze/20 text-brand-light-gray hover:text-brand-gold hover:border-brand-bronze transition-all duration-300 hover:scale-110">
                                <TwitterIcon className="h-5 w-5" />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-gray/50 rounded-full border border-brand-bronze/20 text-brand-light-gray hover:text-brand-gold hover:border-brand-bronze transition-all duration-300 hover:scale-110">
                                <InstagramIcon className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className="text-lg font-semibold text-white mb-4 font-cinzel">QUICK LINKS</h3>
                        <ul className="space-y-3">
                            {quickLinks.map(link => (
                                <li key={link.name}>
                                    <Link to={link.href} className="text-brand-light-gray hover:text-brand-gold transition-colors text-sm">{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h3 className="text-lg font-semibold text-white mb-4 font-cinzel">SERVICES</h3>
                         <ul className="space-y-3">
                            {serviceLinks.map(link => (
                                <li key={link.name}>
                                    <a href={link.href} className="text-brand-light-gray hover:text-brand-gold transition-colors text-sm">{link.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                         <h3 className="text-lg font-semibold text-white mb-4 font-cinzel">CONTACT INFO</h3>
                         <ul className="space-y-4 text-brand-light-gray text-sm">
                             <li className="flex items-start">
                                 <MapPinIcon className="h-5 w-5 mt-1 mr-3 flex-shrink-0 text-brand-gold"/>
                                 <span>Exotic Car Detailing Studio, near Bopal, opposite Kia Showroom, Jaldhara1, Bopal, Ahmedabad, Gujarat 380058</span>
                             </li>
                             <li className="flex flex-col gap-2">
                                 <div className="flex items-center">
                                     <PhoneIcon className="h-5 w-5 mr-3 flex-shrink-0 text-brand-gold"/>
                                     <a href="tel:+919104910050" className="hover:text-white transition-colors">+91 91049 10050</a>
                                 </div>
                                 <div className="flex items-center ml-8">
                                     <a href="tel:+918511196964" className="hover:text-white transition-colors">+91 85111 96964</a>
                                 </div>
                             </li>
                              <li className="flex items-center">
                                 <MailIcon className="h-5 w-5 mr-3 flex-shrink-0 text-brand-gold"/>
                                 <a href="mailto:contact@exoticcarstudio.com" className="hover:text-white transition-colors">contact@exoticcarstudio.com</a>
                             </li>
                         </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Exotic Car Detailing Studio. All Rights Reserved.</p>
                    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                        <div className="flex items-center gap-2">
                            <Link to="/terms" className="hover:text-brand-gold transition-colors">
                                Terms & Conditions
                            </Link>
                            <span>|</span>
                            <Link to="/privacy" className="hover:text-brand-gold transition-colors">
                                Privacy Policy
                            </Link>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-gray-500">|</span>
                            <p className="text-gray-400">
                                Developed by{' '}
                                <a
                                    href="https://www.linkedin.com/in/harsh-surela-2b73aa21a/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-brand-gold hover:text-brand-bronze transition-colors font-semibold"
                                >
                                    Harsh Surela
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;