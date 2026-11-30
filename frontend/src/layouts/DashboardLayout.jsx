import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

export const DashboardLayout = () => {
  const mobileNav = [
    { label: 'Home', to: '/dashboard', exact: true },
    { label: 'Create', to: '/dashboard/create' },
    { label: 'Businesses', to: '/dashboard/businesses' },
    { label: 'Reports', to: '/dashboard/reports' },
    { label: 'Blueprints', to: '/dashboard/world' },
    { label: 'Settings', to: '/dashboard/settings' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-slate-900 flex flex-col">
      {/* Top Navigation Bar */}
      <Navbar />

      {/* Mobile Navigation Strip */}
      <nav className="md:hidden bg-[#0B2545] px-3 py-2 flex items-center gap-1.5 overflow-x-auto border-b border-white/10">
        {mobileNav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.exact}
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                isActive ? 'bg-[#1D4ED8] text-white' : 'text-slate-300 hover:text-white'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Main Body Layout (Sidebar + Main Content Viewport) */}
      <div className="flex flex-1">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Dynamic Route Content */}
        <main className="flex-1 overflow-y-auto p-5 sm:p-8 bg-[#F4F7FB]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
