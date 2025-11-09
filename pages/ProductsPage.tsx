import React from 'react';
import SEO from '../components/SEO';
import Products from '../components/Products';

const ProductsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Premium Car Protection Products"
        description="Explore our range of premium car protection products including ceramic coating, paint protection film (PPF), graphene coating, and interior protection solutions. Top-quality automotive care products from trusted brands."
        keywords="car protection products, ceramic coating, PPF, graphene coating, paint protection film, interior protection, car care products, automotive detailing products"
        url="https://exoticcarstudio.com/products"
      />
      <div className="pt-20">
        <Products />
      </div>
    </>
  );
};

export default ProductsPage;
