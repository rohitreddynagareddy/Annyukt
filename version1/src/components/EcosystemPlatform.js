import React from 'react';
import { Banknote, ShieldAlert, Users, Database, User, Mic, Languages } from 'lucide-react';
import { MOCK_ECOSYSTEM_PARTNERS } from '../data/mockData';

const EcosystemPlatform = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-gray-800">Ecosystem Orchestration</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <PartnerCategory title="Lending Partners" partners={MOCK_ECOSYSTEM_PARTNERS.lenders} icon={Banknote} />
      <PartnerCategory title="Insurance Partners" partners={MOCK_ECOSYSTEM_PARTNERS.insurers} icon={ShieldAlert} />
      <PartnerCategory title="Farmer Producer Orgs (FPOs)" partners={MOCK_ECOSYSTEM_PARTNERS.fpos} icon={Users} />
    </div>

    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold mb-4">Platform Features</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="p-4 bg-gray-50 rounded-lg">
          <Database className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="font-medium text-sm">Automated KYC</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <User className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="font-medium text-sm">Group Lending</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <Mic className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="font-medium text-sm">Voice-based UX</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <Languages className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="font-medium text-sm">Vernacular Support</p>
        </div>
      </div>
    </div>
  </div>
);

const PartnerCategory = ({ title, partners, icon: Icon }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg">
    <Icon className="w-8 h-8 text-green-600 mb-3" />
    <h3 className="text-xl font-semibold mb-4">{title}</h3>
    <div className="space-y-3">
      {partners.map((partner) => (
        <div key={partner.name} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
          <span className="font-medium text-sm">{partner.name}</span>
          <span className="text-xs text-gray-500">{partner.type}</span>
        </div>
      ))}
    </div>
  </div>
);

export default EcosystemPlatform;
