import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
  Home,
  PlusCircle,
  Briefcase,
  BarChart3,
  Boxes,
  Settings,
  LogOut,
  ShieldCheck,
} from 'lucide-react';

export const Sidebar = () => {
  const { logout } = useAuth();

  const menuItems = [
    { name: 'Dashboard Home', path: '/dashboard', icon: Home, exact: true },
    { name: 'Create Business', path: '/dashboard/create', icon: PlusCircle },
    { name: 'My Businesses', path: '/dashboard/businesses', icon: Briefcase },
    { name: 'Executive Reports', path: '/dashboard/reports', icon: BarChart3 },
    { name: 'Operations Blueprints', path: '/dashboard/world', icon: Boxes },
    { name: 'Account & Settings', path: '/dashboard/settings', icon: Settings },
  ];

  return (
    <aside className="hidden md:flex w-64 bg-[#0B2545] border-r border-white/10 flex-col h-[calc(100vh-4rem)] sticky top-16 select-none shrink-0 text-white">
      {/* Navigation List */}
      <div className="p-4 flex-1 space-y-1.5 overflow-y-auto">
        <div className="text-[11px] font-extrabold text-[#FFDE59] uppercase tracking-wider px-3 mb-2">
          Workspace Menu
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.exact}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#1D4ED8] to-[#0891B2] text-white shadow-lg shadow-blue-950/40 ring-1 ring-[#00F2DE]/40'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#FFDE59]' : 'text-[#00F2DE]'}`} />
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Platform Status Badge */}
      <div className="p-4 border-t border-white/10 space-y-3">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5">
          <div className="text-xs font-bold text-[#00F2DE] flex items-center gap-1.5 mb-1">
            <ShieldCheck className="w-4 h-4 text-[#FFDE59]" />
            <span>Planning Suite Ready</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
            Location insights, compliance checklists, INR financial forecasts, and facility floor plans.
          </p>
        </div>

        {/* Sidebar Logout Button */}
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold text-rose-300 hover:text-white hover:bg-rose-600/80 border border-transparent hover:border-rose-400/40 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
