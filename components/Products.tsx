import React from 'react';

const products = [
    {
        category: "Car Perfumes & Air Fresheners",
        description: "Luxury fragrances designed exclusively for automotive interiors",
        items: [
            {
                name: "Exotic Perfume Collection",
                description: "Premium long-lasting fragrances that elevate your driving experience",
                features: ["Long-lasting", "Premium scents", "Elegant design"]
            },
            {
                name: "Black Rope Air Freshener",
                description: "Sophisticated rope-style air freshener with luxurious fragrance",
                features: ["Stylish design", "Subtle fragrance", "Premium quality"]
            },
            {
                name: "Luxury Car Fragrance",
                description: "High-end automotive fragrances for discerning car owners",
                features: ["Designer scents", "Premium packaging", "Long-lasting effect"]
            }
        ],
        image: "https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?q=80&w=2070&auto=format&fit=crop"
    },
    {
        category: "500ml Car-Care Range",
        description: "Professional-grade car care products for showroom results",
        items: [
            {
                name: "Tyre Polish",
                description: "Deep black shine with zero dust attraction",
                features: ["Deep black shine", "Dust-free formula", "Long-lasting protection"]
            },
            {
                name: "Interior/Seat Cleaner",
                description: "Gentle on fabrics and leather, tough on grime",
                features: ["Safe on all surfaces", "Deep cleaning", "Pleasant scent"]
            },
            {
                name: "Car Wash Shampoo",
                description: "pH-balanced formula for safe, effective cleaning",
                features: ["pH balanced", "Rich foam", "Glossy finish"]
            },
            {
                name: "Bug & Tar Remover",
                description: "Powerful formula for stubborn contaminants",
                features: ["Fast-acting", "Safe on paint", "Easy application"]
            }
        ],
        image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=2071&auto=format&fit=crop"
    },
    {
        category: "Ceramic Coating Products",
        description: "Advanced nano-ceramic protection for ultimate paint care",
        items: [
            {
                name: "Professional Ceramic Coating",
                description: "Industry-leading 9H hardness ceramic protection",
                features: ["9H hardness", "Hydrophobic beading", "UV protection", "3-5 year durability"]
            },
            {
                name: "Ceramic Spray Sealant",
                description: "Easy-to-apply ceramic protection for regular maintenance",
                features: ["Easy application", "Glossy finish", "6-month protection"]
            }
        ],
        image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=2074&auto=format&fit=crop"
    }
];

const Products: React.FC = () => {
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

                <div className="space-y-24">
                    {products.map((product, idx) => (
                        <div
                            key={idx}
                            className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
                        >
                            <div className="lg:w-1/2">
                                <div className="relative group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/20 to-brand-bronze/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <img
                                        src={product.image}
                                        alt={product.category}
                                        className="relative w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                                    />
                                </div>
                            </div>

                            <div className="lg:w-1/2 space-y-6">
                                <div>
                                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-3">
                                        {product.category}
                                    </h3>
                                    <p className="text-gray-400 text-lg">
                                        {product.description}
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    {product.items.map((item, itemIdx) => (
                                        <div
                                            key={itemIdx}
                                            className="p-6 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-xl hover:border-brand-gold/50 transition-all duration-300 group"
                                        >
                                            <h4 className="text-xl font-bold text-white mb-2 group-hover:text-brand-gold transition-colors">
                                                {item.name}
                                            </h4>
                                            <p className="text-gray-400 text-sm mb-3">
                                                {item.description}
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {item.features.map((feature, featureIdx) => (
                                                    <span
                                                        key={featureIdx}
                                                        className="px-3 py-1 bg-brand-bronze/10 text-brand-bronze text-xs rounded-full border border-brand-bronze/20"
                                                    >
                                                        {feature}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gold hover:bg-brand-gold/90 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
                                >
                                    Shop Now
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;
