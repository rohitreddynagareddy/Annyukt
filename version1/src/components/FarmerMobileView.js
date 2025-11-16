import React from 'react';
import { LayoutDashboard, Banknote, Mic, Bell, User, Languages, CloudRain } from 'lucide-react';

const FarmerMobileView = () => (
  <div className="flex justify-center">
    <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-900">
      <div className="h-[700px] flex flex-col">
        <div className="bg-green-700 text-white p-4 flex justify-between items-center">
          <h4 className="font-bold text-lg">Agri-Mitra</h4>
          <Languages className="w-6 h-6" />
        </div>

        <div className="flex-1 bg-gray-100 p-4 space-y-4 overflow-y-auto">
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <p className="text-sm text-gray-500">Your Pre-Approved Loan</p>
            <p className="text-3xl font-bold text-green-600">₹1,50,000</p>
            <button className="mt-2 w-full px-4 py-2 bg-green-600 text-white font-semibold rounded-full">
              Accept Offer
            </button>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md">
            <h5 className="font-semibold mb-2">My Alerts</h5>
            <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
              <CloudRain className="w-6 h-6 text-yellow-500" />
              <div>
                <p className="font-medium text-sm">Drought Warning</p>
                <p className="text-xs text-gray-600">Low rainfall expected. Tap for tips.</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md">
            <h5 className="font-semibold mb-2">Market Prices (Nashik)</h5>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Grapes:</span> <span className="font-medium text-green-700">₹85/kg</span></div>
              <div className="flex justify-between"><span>Pomegranates:</span> <span className="font-medium text-green-700">₹110/kg</span></div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 border-t flex justify-around items-center">
          <button className="text-center text-green-700">
            <LayoutDashboard className="w-6 h-6 mx-auto" />
            <span className="text-xs">Home</span>
          </button>
          <button className="text-center text-gray-500">
            <Banknote className="w-6 h-6 mx-auto" />
            <span className="text-xs">My Loans</span>
          </button>
          <button className="text-center text-gray-500">
            <Mic className="w-8 h-8 mx-auto bg-green-600 text-white p-2 rounded-full -mt-6" />
            <span className="text-xs mt-1">Voice Assist</span>
          </button>
          <button className="text-center text-gray-500">
            <Bell className="w-6 h-6 mx-auto" />
            <span className="text-xs">Alerts</span>
          </button>
          <button className="text-center text-gray-500">
            <User className="w-6 h-6 mx-auto" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default FarmerMobileView;
