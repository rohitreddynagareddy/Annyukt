import { CloudRain, Bug, Bell } from 'lucide-react';

export const MOCK_FARMER_DATA = {
  id: 'FMR100234',
  name: 'R. Kumar',
  location: 'Nashik, Maharashtra',
  agriStack: {
    farmerId: 'UIDF-8923-1234',
    landRecords: 'Verified (2.5 Hectares, Plot 7A)',
    cropRegistry: 'Verified (Grapes, Pomegranates)',
    consent: 'Granted (KYC, Data Sharing)'
  },
  creditScore: 785,
  scoreStatus: 'Pre-Approved',
  creditLimit: '₹1,50,000',
  xaiFactors: [
    { impact: 'positive', text: 'Satellite soil moisture data (Optimal)' },
    { impact: 'positive', text: 'Verified land records (2.5 Hectares)' },
    { impact: 'positive', text: 'Consistent crop history (Grapes)' },
    { impact: 'positive', text: 'Strong FPO membership' },
    { impact: 'negative', text: 'Moderate pest risk in region' }
  ],
  dataSources: [
    { name: 'Agri Stack (Land, Crop)', status: 'Verified', color: 'text-green-500' },
    { name: 'Govt. Weather API', status: 'Real-time', color: 'text-blue-500' },
    { name: 'ISRO Satellite Data', status: 'Analyzed', color: 'text-purple-500' },
    { name: 'FPO Membership DB', status: 'Verified', color: 'text-green-500' },
  ]
};

export const MOCK_ALERTS = [
  { id: 'A1', type: 'drought', location: 'Vidarbha Region', severity: 'High', icon: CloudRain, color: 'text-yellow-500', details: 'Low rainfall recorded for 3 consecutive weeks. Soil moisture levels are 40% below average. Portfolio at risk: 18 loans.', suggestedActions: ['Notify FPOs in the region.', 'Prepare for loan restructure requests.', 'Send water conservation tips to farmers.'] },
  { id: 'A2', type: 'pest', location: 'Nashik (Plot 12B-22D)', severity: 'Medium', icon: Bug, color: 'text-green-600', details: 'Satellite imagery shows patterns consistent with a Fall Armyworm outbreak. 4 farmers have reported sightings.', suggestedActions: ['Send targeted pesticide advisory.', 'Notify local agri-input suppliers.', 'Dispatch field agent to verify.'] },
  { id: 'A3', type: 'flood', location: 'Kolhapur District', severity: 'Critical', icon: CloudRain, color: 'text-red-600', details: 'River levels have breached the critical mark due to extreme rainfall. Flash flood warning issued by authorities.', suggestedActions: ['Activate emergency credit line for affected farmers.', 'Proactively contact farmers in flood-plain.', 'Pause repayments for 30 days.'] },
  { id: 'A4', type: 'system', location: 'NABARD API', severity: 'Info', text: 'New subsidy scheme added', icon: Bell, color: 'text-blue-500', details: 'NABARD has announced a new 2% interest subvention scheme for dairy farmers. Our platform has been updated.', suggestedActions: ['Notify eligible farmers.', 'Update AI model with new scheme parameters.'] },
];

export const MOCK_ECOSYSTEM_PARTNERS = {
  lenders: [
    { name: 'NABARD', type: 'Govt. Bank' },
    { name: 'Local Gramin Bank', type: 'Regional Bank' },
    { name: 'Fintech Lender', type: 'NBFC' },
  ],
  insurers: [
    { name: 'Agri-Insurance Co.', type: 'Public Sector' },
    { name: 'MicroInsure', type: 'Private' },
  ],
  fpos: [
    { name: 'Nashik Valley FPO', type: 'Grapes' },
    { name: 'Vidarbha Organics', type: 'Cotton' },
  ]
};
