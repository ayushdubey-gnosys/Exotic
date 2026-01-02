import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const coatingProducts = [
    {
        name: "Ceramic Coating",
        description: "Advanced 9H hardness ceramic protection with hydrophobic properties for long-lasting shine and superior paint protection",
        features: ["9H Hardness", "Hydrophobic Effect", "UV Protection", "3-7 Years Durability"],
        image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80",
        category: "Protection Coating"
    },
    {
        name: "Graphene Coating",
        description: "Next-generation graphene-infused coating offering superior heat dissipation, enhanced gloss, and unmatched durability",
        features: ["Enhanced Gloss", "Heat Resistance", "Self-Healing Properties", "5-10 Years Protection"],
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80",
        category: "Protection Coating"
    },
    {
        name: "Satin Coating",
        description: "Premium satin finish coating that provides a unique matte appearance while offering excellent protection",
        features: ["Matte Finish", "Stain Resistant", "Easy Maintenance", "Premium Aesthetics"],
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
        category: "Protection Coating"
    },
    {
        name: "Exo-Armor",
        description: "Ultimate multi-layer protection system combining ceramic and polymer technology for maximum paint preservation",
        features: ["Multi-Layer Protection", "Extreme Durability", "Chemical Resistance", "Showroom Finish"],
        image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80",
        category: "Protection Coating"
    }
];

const ppfBrands = [
    {
        name: "Painteye PPF",
        description: "Premium Paint Protection Film with self-healing technology and superior clarity",
        logo: "/painteyeblacklogo.png",
        website: "https://www.painteye.com",
        features: ["Self-Healing", "Crystal Clear", "Stain Resistant", "10 Years Warranty"]
    },
    {
        name: "Xpel PPF",
        description: "Industry-leading paint protection film trusted by automotive enthusiasts worldwide",
        logo: "/xpel.svg",
        website: "https://www.xpel.com",
        features: ["Ultimate Protection", "Advanced Technology", "Guaranteed Quality", "Lifetime Warranty"]
    }
];

const carouselProducts = [
    {
        name: "Exotic Perfume Collection",
        description: "Premium long-lasting fragrances that elevate your driving experience",
        features: ["Long-lasting", "Premium scents", "Elegant design"],
        image: "/hero/20250709_1307_Elegant Perfume Display_remix_01jzq1rg6kfx7sry63fjtjj56b.png"
    },
    {
        name: "Black Rope Air Freshener",
        description: "Sophisticated rope-style air freshener with luxurious fragrance",
        features: ["Stylish design", "Subtle fragrance", "Premium quality"],
        image: "/hero/20250708_1759_Perfume Bottle Hanging_remix_01jzn037fxfp1awhfk19gn5sry.png"
    },
    {
        name: "Luxury Car Fragrance",
        description: "High-end automotive fragrances for discerning car owners",
        features: ["Designer scents", "Premium packaging", "Long-lasting effect"],
        image: "/hero/20250709_1238_Premium Car Freshener_remix_01jzq03t1jes0v3cvpdapws1y1.png"
    }
];

const audioUpgrades = [
    { name: "Focal", description: "Premium French audio engineering for exceptional sound quality", category: "Audio Upgrades" },
    { name: "BLAM Audio", description: "High-performance audio systems for audiophiles", category: "Audio Upgrades" },
    { name: "JL Audio", description: "Industry-leading subwoofers and amplifiers", category: "Audio Upgrades" },
    { name: "Accession", description: "Professional grade audio components", category: "Audio Upgrades" },
    { name: "Musway", description: "German engineered audio excellence", category: "Audio Upgrades" },
    { name: "Helix", description: "Precision audio tuning and components", category: "Audio Upgrades" },
    { name: "Sound Magus", description: "High-fidelity audio solutions", category: "Audio Upgrades" },
    { name: "Groundzero", description: "Competition-grade audio systems", category: "Audio Upgrades" },
    { name: "Recoil", description: "Premium audio cables and accessories", category: "Audio Upgrades" }
];

const interiorProducts = [
    {
        name: "Seat Covers & Interior Upgrade",
        description: "Premium seat covers and complete interior enhancement solutions",
        features: ["Custom-fit designs", "Premium materials", "Professional installation"],
        category: "Interior"
    }
];

const electronicsProducts = [
    {
        name: "Android Players",
        description: "Advanced infotainment systems with Android integration",
        features: ["Touch screen display", "GPS navigation", "Bluetooth connectivity"],
        category: "Electronics"
    },
    {
        name: "Steering Wheel Upgrades",
        description: "Premium steering wheel replacements and enhancements",
        features: ["Ergonomic design", "Premium materials", "Custom fitment"],
        category: "Interior"
    }
];

const bodykitProducts = [
    {
        name: "Body Kits",
        description: "Transform your vehicle's appearance with premium body kits",
        features: ["Aerodynamic design", "Premium quality", "Professional installation"],
        category: "Exterior"
    }
];

const allProducts = [
    {
        name: "Tyre Dresser",
        description: "High gloss finish with long-lasting shine",
        features: ["High gloss finish", "Long-lasting shine", "Professional grade"],
        image: "/hero/01.png",
        category: "Car Care"
    },
    {
        name: "Shampoo",
        description: "Luxury care for your car's skin",
        features: ["pH balanced", "Rich foam", "Premium formula"],
        image: "/hero/02.png",
        category: "Car Care"
    },
    {
        name: "Dashboard Polish",
        description: "Shine that lasts - Protection that matters!",
        features: ["UV protection", "Anti-static", "Long-lasting shine"],
        image: "/hero/03.png",
        category: "Car Care"
    },
    {
        name: "Leather & Fabric Cleaner",
        description: "Clean the comfort, Revive the look!",
        features: ["Safe on all surfaces", "Deep cleaning", "Restores appearance"],
        image: "/hero/04.png",
        category: "Car Care"
    },
    {
        name: "Tar Remover",
        description: "Melts tar, Saves paint!",
        features: ["Fast-acting", "Paint safe", "Easy application"],
        image: "/hero/05.png",
        category: "Car Care"
    },
    {
        name: "Iron Remover",
        description: "Dissolve contamination, Detailinith precision!",
        features: ["Removes iron particles", "Color-changing formula", "Safe on paint"],
        image: "/hero/06.png",
        category: "Car Care"
    }
];

const Products: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-advance carousel every 4 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % carouselProducts.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % carouselProducts.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + carouselProducts.length) % carouselProducts.length);
    };

    return (
        <section id="products" className="relative py-24">
            <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-brand-bronze"></div>
                        <span className="text-xs font-bold tracking-[0.3em] text-brand-bronze/80 uppercase">
                            Premium Collection
                        </span>
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-brand-bronze"></div>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white">
                        Our <span className="text-brand-gold">Products</span>
                    </h2>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Premium car care products designed for enthusiasts who demand showroom results
                    </p>
                </div>

                {/* Car Detailing Products - Protection Coatings */}
                <div className="mb-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-4 text-center">
                        Car Detailing Products
                    </h3>
                    <p className="text-gray-400 text-center mb-8 max-w-2xl mx-auto">
                        Premium protection coatings for superior paint preservation and enhancement
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {coatingProducts.map((product, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl overflow-hidden hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                {/* Product Image */}
                                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-950">
                                    <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/20 to-brand-bronze/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 relative z-10"
                                    />
                                    <div className="absolute top-4 right-4 z-20">
                                        <span className="px-3 py-1 bg-brand-gold/90 backdrop-blur-sm text-black text-xs font-bold rounded-full">
                                            {product.category}
                                        </span>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                </div>

                                {/* Product Info */}
                                <div className="p-6">
                                    <h4 className="text-xl font-cinzel font-bold text-white mb-2 group-hover:text-brand-gold transition-colors">
                                        {product.name}
                                    </h4>
                                    <p className="text-gray-400 text-sm mb-4">
                                        {product.description}
                                    </p>

                                    {/* Features */}
                                    <div className="space-y-2">
                                        {product.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-sm text-gray-300">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Hover Effect Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Paint Protection Film (PPF) Section */}
                <div className="mb-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-4 text-center">
                        Paint Protection Film (PPF)
                    </h3>
                    <p className="text-gray-400 text-center mb-8 max-w-2xl mx-auto">
                        Premium paint protection films from world-renowned brands for ultimate vehicle protection
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {ppfBrands.map((brand, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl overflow-hidden hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                {/* Brand Logo Section */}
                                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-white to-gray-100 flex items-center justify-center p-8">
                                    <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-brand-bronze/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <img
                                        src={brand.logo}
                                        alt={brand.name}
                                        className="max-h-32 max-w-full object-contain transition-transform duration-500 group-hover:scale-110 relative z-10"
                                    />
                                </div>

                                {/* Brand Info */}
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="text-xl font-cinzel font-bold text-white group-hover:text-brand-gold transition-colors">
                                            {brand.name}
                                        </h4>
                                        <a
                                            href={brand.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-brand-bronze hover:text-brand-gold transition-colors"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </a>
                                    </div>
                                    <p className="text-gray-400 text-sm mb-4">
                                        {brand.description}
                                    </p>

                                    {/* Features */}
                                    <div className="space-y-2">
                                        {brand.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-sm text-gray-300">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Hover Effect Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Car Perfumes & Air Fresheners Carousel */}
                <div className="mb-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-8 text-center">
                        Car Perfumes & Air Fresheners
                    </h3>

                    <div className="relative max-w-4xl mx-auto">
                        {/* Carousel Container */}
                        <div className="relative overflow-hidden rounded-2xl">
                            <div
                                className="flex transition-transform duration-700 ease-in-out"
                                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                            >
                                {carouselProducts.map((product, index) => (
                                    <div key={index} className="min-w-full">
                                        <div className="relative group">
                                            {/* Image */}
                                            <div className="relative h-[500px] overflow-hidden rounded-2xl">
                                                <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/20 to-brand-bronze/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                                            </div>

                                            {/* Text Content at Bottom */}
                                            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                                                <h4 className="text-3xl font-cinzel font-bold text-brand-gold mb-3">
                                                    {product.name}
                                                </h4>
                                                <p className="text-lg text-gray-200 mb-4">
                                                    {product.description}
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    {product.features.map((feature, idx) => (
                                                        <span
                                                            key={idx}
                                                            className="px-4 py-2 bg-brand-bronze/20 backdrop-blur-sm text-brand-gold text-sm rounded-full border border-brand-gold/30"
                                                        >
                                                            {feature}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Navigation Buttons */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-brand-gold/80 backdrop-blur-sm rounded-full transition-all duration-300 group"
                        >
                            <svg className="w-6 h-6 text-white group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-brand-gold/80 backdrop-blur-sm rounded-full transition-all duration-300 group"
                        >
                            <svg className="w-6 h-6 text-white group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        {/* Dots Navigation */}
                        <div className="flex justify-center gap-3 mt-6">
                            {carouselProducts.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                        currentSlide === index
                                            ? 'bg-brand-gold w-8'
                                            : 'bg-brand-bronze/50 hover:bg-brand-bronze'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Other Products Grid */}
                <div>
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-8 text-center">
                        More Products
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {allProducts.map((product, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl overflow-hidden hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                {/* Product Image */}
                                <div className="relative h-80 overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-950 flex items-center justify-center p-4">
                                    <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/20 to-brand-bronze/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 relative z-10"
                                    />
                                    <div className="absolute top-4 right-4 z-20">
                                        <span className="px-3 py-1 bg-brand-gold/90 backdrop-blur-sm text-black text-xs font-bold rounded-full">
                                            {product.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Product Info */}
                                <div className="p-6">
                                    <h4 className="text-xl font-cinzel font-bold text-white mb-2 group-hover:text-brand-gold transition-colors">
                                        {product.name}
                                    </h4>
                                    <p className="text-gray-400 text-sm mb-4">
                                        {product.description}
                                    </p>

                                    {/* Features */}
                                    <div className="space-y-2">
                                        {product.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-sm text-gray-300">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Hover Effect Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                            </div>
                        ))}
                    </div>

                </div>

                {/* Audio Upgrades Section */}
                <div className="mt-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-4 text-center">
                        Audio Upgrades
                    </h3>
                    <p className="text-gray-400 text-center mb-8 max-w-2xl mx-auto">
                        Transform your driving experience with premium audio systems from world-renowned brands
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {audioUpgrades.map((brand, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-xl p-6 hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                <div className="text-center">
                                    <h4 className="text-lg font-cinzel font-bold text-white mb-2 group-hover:text-brand-gold transition-colors">
                                        {brand.name}
                                    </h4>
                                    <p className="text-gray-400 text-xs">
                                        {brand.description}
                                    </p>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Interior Upgrades Section */}
                <div className="mt-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-8 text-center">
                        Interior Enhancements
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {interiorProducts.map((product, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-8 hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                <div className="absolute top-4 right-4">
                                    <span className="px-3 py-1 bg-brand-gold/90 backdrop-blur-sm text-black text-xs font-bold rounded-full">
                                        {product.category}
                                    </span>
                                </div>
                                <h4 className="text-xl font-cinzel font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                                    {product.name}
                                </h4>
                                <p className="text-gray-400 text-sm mb-4">
                                    {product.description}
                                </p>
                                <div className="space-y-2">
                                    {product.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-sm text-gray-300">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Electronics & Steering Section */}
                <div className="mt-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-8 text-center">
                        Electronics & Steering
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {electronicsProducts.map((product, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-8 hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                <div className="absolute top-4 right-4">
                                    <span className="px-3 py-1 bg-brand-gold/90 backdrop-blur-sm text-black text-xs font-bold rounded-full">
                                        {product.category}
                                    </span>
                                </div>
                                <h4 className="text-xl font-cinzel font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                                    {product.name}
                                </h4>
                                <p className="text-gray-400 text-sm mb-4">
                                    {product.description}
                                </p>
                                <div className="space-y-2">
                                    {product.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-sm text-gray-300">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Body Kits Section */}
                <div className="mt-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-8 text-center">
                        Body Kits
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {bodykitProducts.map((product, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-8 hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                <div className="absolute top-4 right-4">
                                    <span className="px-3 py-1 bg-brand-gold/90 backdrop-blur-sm text-black text-xs font-bold rounded-full">
                                        {product.category}
                                    </span>
                                </div>
                                <h4 className="text-xl font-cinzel font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                                    {product.name}
                                </h4>
                                <p className="text-gray-400 text-sm mb-4">
                                    {product.description}
                                </p>
                                <div className="space-y-2">
                                    {product.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-sm text-gray-300">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>
                            </div>
                        ))}
                    </div>

                    {/* Contact CTA */}
                    <div className="text-center mt-12">
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
                        >
                            Get Your Products
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Products;
