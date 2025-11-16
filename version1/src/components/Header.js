import React from 'react';
import { Bell } from 'lucide-react';

const Header = () => (
  <header className="bg-white p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 z-10">
    <h2 className="text-xl font-semibold text-gray-800">Welcome, Loan Officer</h2>
    <div className="flex items-center space-x-4">
      <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full">
        <Bell className="w-6 h-6" />
      </button>
      <div className="w-10 h-10 rounded-full bg-green-700 text-white flex items-center justify-center font-bold">
        LO
      </div>
    </div>
  </header>
);

export default Header;
