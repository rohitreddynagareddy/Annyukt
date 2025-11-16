import React from 'react';
import { LayoutDashboard, UserCheck, ShieldAlert, Users, Smartphone } from 'lucide-react';

const Sidebar = ({ currentPage, setPage }) => {
  const navItems = [
    { name: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { name: 'assessment', label: 'Credit Assessment', icon: UserCheck },
    { name: 'risk', label: 'Risk Mitigation', icon: ShieldAlert },
    { name: 'ecosystem', label: 'Ecosystem', icon: Users },
    { name: 'mobile', label: 'Farmer View', icon: Smartphone },
  ];

  return (
    <nav className="w-64 bg-white border-r border-gray-200 p-6 flex flex-col shadow-lg">
      <h1 className="text-2xl font-bold text-green-700 mb-10">Ann Yukt</h1>
      <ul className="space-y-2">
        {navItems.map(item => (
          <li key={item.name}>
            <SidebarButton
              label={item.label}
              icon={item.icon}
              isActive={currentPage === item.name}
              onClick={() => setPage(item.name)}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
};

const SidebarButton = ({ label, icon: Icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
      isActive
        ? 'bg-green-100 text-green-700 shadow-sm'
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
    }`}
  >
    <Icon className="w-5 h-5" />
    <span className="font-medium text-sm">{label}</span>
  </button>
);

export default Sidebar;
