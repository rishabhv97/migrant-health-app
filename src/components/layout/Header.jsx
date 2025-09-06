import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm p-4 flex justify-between items-center">
      <div className="flex-1">
        <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
      </div>
      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search migrants..."
            className="pl-10 pr-4 py-2 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-300 w-48 md:w-64 transition-all"
          />
        </div>
        <button className="p-2 rounded-full hover:bg-gray-100 text-gray-600">
          <Bell className="w-6 h-6" />
        </button>
        <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <User className="text-white" />
            </div>
            <div className="hidden md:block">
                <p className="font-semibold text-sm text-gray-700">Dr. A. Kumar</p>
                <p className="text-xs text-gray-500">Health Officer</p>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
