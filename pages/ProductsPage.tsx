import React from 'react';
import Products from '../components/Products';

const ProductsPage: React.FC = () => {
  return (
    <>
      <div className="pt-24 pb-12 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-4">
            Premium <span className="text-brand-gold">Products</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Luxury car care products designed for enthusiasts who demand showroom results
          </p>
        </div>
      </div>
      <Products />
    </>
  );
};

export default ProductsPage;
