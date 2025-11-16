import React from 'react';
import { UserCheck, ShieldAlert } from 'lucide-react';
import { MOCK_ALERTS } from '../data/mockData';
import AlertItem from './AlertItem';

const Dashboard = ({ openModal, setPage }) => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-gray-800">Platform Dashboard</h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="Total Loans Disbursed" value="₹1.2 Cr" note="+5% this month" />
      <StatCard title="Active Applications" value="89" note="12 new today" />
      <StatCard title="Portfolio at Risk" value="4.2%" note="-0.5% vs. last week" />
      <StatCard title="Avg. Processing Time" value="24 Hrs" note="Down from 48 Hrs" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button onClick={() => setPage('assessment')} className="p-6 bg-green-50 hover:bg-green-100 rounded-lg text-left shadow-sm">
            <UserCheck className="w-8 h-8 text-green-600 mb-2" />
            <h4 className="font-semibold text-green-800">Assess New Farmer</h4>
            <p className="text-sm text-gray-600">Use AI scoring for instant results</p>
          </button>
          <button onClick={() => setPage('risk')} className="p-6 bg-red-50 hover:bg-red-100 rounded-lg text-left shadow-sm">
            <ShieldAlert className="w-8 h-8 text-red-600 mb-2" />
            <h4 className="font-semibold text-red-800">Review Risk Alerts</h4>
            <p className="text-sm text-gray-600">Check portfolio for new warnings</p>
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold mb-4">Recent Alerts</h3>
        <div className="space-y-4">
          {MOCK_ALERTS.slice(0, 4).map(alert => (
            <AlertItem key={alert.id} alert={alert} openModal={openModal} />
          ))}
          <button
            onClick={() => setPage('risk')}
            className="w-full text-sm font-medium text-green-600 hover:text-green-700"
          >
            View All Alerts
          </button>
        </div>
      </div>
    </div>
  </div>
);

const StatCard = ({ title, value, note }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg">
    <h3 className="text-sm font-medium text-gray-500">{title}</h3>
    <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
    <p className="text-sm text-gray-500 mt-2">{note}</p>
  </div>
);

export default Dashboard;
