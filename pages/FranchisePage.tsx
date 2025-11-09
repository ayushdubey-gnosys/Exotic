import React from 'react';
import SEO from '../components/SEO';
import FranchiseOpportunity from '../components/FranchiseOpportunity';

const FranchisePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Franchise Opportunities"
        description="Join India's largest car detailing chain with 125+ studios. Explore franchise opportunities with Exotic Car Detailing Studio. Get complete training, marketing support, and technical guidance. Start your own car detailing business."
        keywords="car detailing franchise, franchise opportunity India, car care franchise, detailing business, franchise investment, car wash franchise, automotive franchise opportunities"
        url="https://exoticcarstudio.com/franchise"
      />
      <div className="pt-20">
        <FranchiseOpportunity />
      </div>
    </>
  );
};

export default FranchisePage;
