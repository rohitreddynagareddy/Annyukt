import React from 'react';
import { MapPin } from 'lucide-react';
import { MOCK_ALERTS } from '../data/mockData';
import AlertItem from './AlertItem';

const RiskMitigation = ({ openModal }) => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-gray-800">Portfolio Risk Mitigation</h2>
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold mb-4">Real-Time Risk Map</h3>
      <RiskMapSimulation />
    </div>
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold mb-4">Live Alerts Feed</h3>
      <div className="space-y-3">
        {MOCK_ALERTS.map(alert => (
          <AlertItem
            key={alert.id}
            alert={alert}
            showAction
            openModal={openModal}
          />
        ))}
      </div>
    </div>
  </div>
);

const RiskMapSimulation = () => (
  <div className="relative h-96 bg-green-100 rounded-lg overflow-hidden border">
    <img
      src="https://placehold.co/1000x400/e0f2e9/34d399?text=Simulated+Map+of+Maharashtra"
      alt="Simulated Risk Map"
      className="w-full h-full object-cover opacity-30"
    />
    <div className="absolute inset-0 flex items-center justify-center">
      <p className="text-green-700 font-bold text-lg">Live Risk Map Simulation</p>
    </div>
    <MapPinAlert type="drought" severity="High" label="Vidarbha" style={{ top: '30%', left: '60%' }} />
    <MapPinAlert type="pest" severity="Medium" label="Nashik" style={{ top: '45%', left: '30%' }} />
    <MapPinAlert type="flood" severity="Critical" label="Kolhapur" style={{ top: '70%', left: '25%' }} />
  </div>
);

const MapPinAlert = ({ type, severity, label, style }) => {
  let color = 'bg-gray-500';
  if (severity === 'High') color = 'bg-yellow-500';
  if (severity === 'Medium') color = 'bg-green-600';
  if (severity === 'Critical') color = 'bg-red-600';

  return (
    <div className="absolute transform -translate-x-1/2 -translate-y-1/2 text-center" style={style}>
      <div className="relative px-2 py-1 text-xs text-white bg-gray-800 rounded-md -top-10 shadow-lg">
        {label} ({severity} {type})
        <div className="absolute w-3 h-3 bg-gray-800 transform rotate-45 -bottom-1 left-1/2 -translate-x-1/2"></div>
      </div>
      <MapPin className={`w-8 h-8 ${color.replace('bg-', 'text-')}`} />
      <div className={`w-3 h-3 rounded-full ${color} opacity-70 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}></div>
    </div>
  );
};

export default RiskMitigation;
