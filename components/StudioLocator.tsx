import React, { useState, useMemo } from 'react';
import { X } from 'lucide-react';

const StudioLocator: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState('');

  const studios = [
    {
      city: 'Bopal (Headquarter)',
      address: 'Exotic Car Detailing Studio, near Bopal, opposite Kia Showroom, Jaldhara1, Bopal, Ahmedabad, Gujarat 380058',
      phone: '+91 74350 10050'
    },
    {
      city: 'Gandhinagar',
      address: 'Exotic Car Detailing Studio, Near the Urbania Mall, Palm Road, Kudasan, Gandhinagar, Gujarat 382419',
      phone: '+91 74350 10050'
    },
    {
      city: 'Baroda',
      address: 'Baroda, Gujarat',
      phone: '+91 74350 10050'
    },
    {
      city: 'Mithakali',
      address: 'Mithakali, Ahmedabad, Gujarat',
      phone: '+91 74350 10050'
    },
    {
      city: 'Kargil',
      address: 'Kargil, Ahmedabad, Gujarat',
      phone: '+91 74350 10050'
    },
  ];

  // Filter studios based on search query
  const filteredStudios = useMemo(() => {
    if (!selectedCity.trim()) return studios;

    const searchTerm = selectedCity.toLowerCase();
    return studios.filter(studio =>
      studio.city.toLowerCase().includes(searchTerm) ||
      studio.address.toLowerCase().includes(searchTerm)
    );
  }, [selectedCity]);

  const handleClearSearch = () => {
    setSelectedCity('');
  };

  return (
    <section id="studio-locator" className="relative py-24 overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-black to-brand-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,111,71,0.05),transparent_50%)]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-cinzel font-bold mb-6 text-brand-bronze">
            Find Your Nearest Studio
          </h2>
          <p className="text-xl text-brand-light-gray max-w-2xl mx-auto">
            7+ Studios across Gujarat
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Enter your city"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-6 py-4 pr-20 bg-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300"
              />
              {selectedCity && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-12 top-1/2 -translate-y-1/2 p-1 text-brand-light-gray hover:text-brand-gold transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <svg className="w-6 h-6 text-brand-bronze" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <div className="space-y-4">
              {filteredStudios.length > 0 ? (
                filteredStudios.map((studio) => (
                <div
                  key={studio.city}
                  className="group p-6 bg-gradient-to-br from-brand-gray/80 to-brand-gray/50 backdrop-blur-xl border border-brand-bronze/10 rounded-2xl cursor-pointer hover:border-brand-bronze/30 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-brand-gold mb-2 group-hover:text-brand-bronze transition-colors font-cinzel">
                        {studio.city}
                      </h3>
                      <p className="text-brand-light-gray mb-2">{studio.address}</p>
                      <p className="text-brand-silver">{studio.phone}</p>
                    </div>
                    <svg className="w-6 h-6 text-brand-bronze group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))
              ) : (
                <div className="p-8 bg-brand-gray/30 backdrop-blur-xl border border-brand-bronze/10 rounded-2xl text-center">
                  <p className="text-brand-light-gray">
                    No studios found matching "{selectedCity}". Try a different search.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden h-[600px] border border-brand-bronze/20 bg-brand-gray/30">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-bronze/10 to-transparent" />
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29372.917525961682!2d72.4219608306885!3d23.037915511146323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8567d98bb00d%3A0xfcd5fca21406dabd!2sExotic%20Car%20Detailing%20Studio!5e0!3m2!1sen!2sin!4v1770204485899!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-3xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioLocator;
