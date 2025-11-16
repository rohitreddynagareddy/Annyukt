import React from 'react';
import Dashboard from './Dashboard';
import CreditAssessment from './CreditAssessment';
import RiskMitigation from './RiskMitigation';
import EcosystemPlatform from './EcosystemPlatform';
import FarmerMobileView from './FarmerMobileView';

const PageContent = ({ page, ...props }) => {
  switch (page) {
    case 'dashboard':
      return <Dashboard {...props} />;
    case 'assessment':
      return <CreditAssessment {...props} />;
    case 'risk':
      return <RiskMitigation {...props} />;
    case 'ecosystem':
      return <EcosystemPlatform {...props} />;
    case 'mobile':
      return <FarmerMobileView {...props} />;
    default:
      return <Dashboard {...props} />;
  }
};

export default PageContent;
