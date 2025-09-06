import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, BarChart2, HeartPulse, UserPlus } from 'lucide-react';
import PropTypes from 'prop-types';

const navLinks = [
  { to: '/', text: 'Dashboard', icon: Home },
  { to: '/migrants', text: 'Migrants', icon: Users },
  { to: '/analytics', text: 'Analytics', icon: BarChart2 },
  { to: '/add-migrant', text: 'Register Patient', icon: UserPlus }, // New link
];

const SidebarLink = ({ to, text, icon: Icon }) => {
    const baseClasses = "flex items-center p-3 my-1 rounded-lg transition-colors duration-200";
    const inactiveClasses = "text-gray-600 hover:bg-primary-50 hover:text-primary-800";
    const activeClasses = "bg-primary text-white shadow-md";

    return (
        <NavLink
            to={to}
            end={to === '/'}
            className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
        >
            <Icon className="w-6 h-6 mr-3" />
            <span className="font-medium">{text}</span>
        </NavLink>
    );
}

SidebarLink.propTypes = {
    to: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    icon: PropTypes.elementType.isRequired,
};

const Sidebar = () => {
  return (
    <div className="w-64 bg-white h-full shadow-lg flex-shrink-0 flex flex-col p-4">
      <div className="flex items-center mb-8 p-3">
        <HeartPulse className="w-10 h-10 text-primary" />
        <h1 className="text-xl font-bold text-gray-800 ml-3">Vyom Health</h1>
      </div>
      <nav className="flex-1">
          {navLinks.map((link) => (
              <SidebarLink key={link.to} {...link} />
          ))}
      </nav>
      <div className="mt-auto p-4 bg-accent rounded-lg text-center">
          <p className="text-sm text-gray-600">Kerala Health Initiative</p>
          <p className="text-xs text-gray-500 mt-1">&copy; 2025 All Rights Reserved</p>
      </div>
    </div>
  );
};

export default Sidebar;

