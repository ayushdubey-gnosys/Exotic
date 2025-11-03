import React from 'react';
import FranchiseOpportunity from '../components/FranchiseOpportunity';

const FranchisePage: React.FC = () => {
  return (
    <>
      <div className="pt-24 pb-12 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-4">
            Franchise <span className="text-brand-gold">Opportunity</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Join India's premier car detailing studio network
          </p>
        </div>
      </div>
      <FranchiseOpportunity />
    </>
  );
};

export default FranchisePage;
