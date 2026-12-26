import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LogOut, Plus } from 'lucide-react';
import Logo from './Logo';

export const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 border-b border-slate-200/80 bg-white/95 backdrop-blur-md sticky top-0 z-30 px-4 sm:px-6 flex items-center justify-between shadow-xs">
      {/* App Branding & Logo */}
      <Link to="/dashboard" className="flex items-center gap-3">
        <Logo size="md" variant="dark" subtitle="Business Feasibility Platform" />
      </Link>

      {/* User Profile & Actions */}
      <div className="flex items-center gap-3">
        <Link
          to="/dashboard/create"
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2545] hover:bg-[#133B6E] text-white text-xs font-bold shadow-xs transition-all"
        >
          <Plus className="w-3.5 h-3.5 text-[#FFDE59]" />
          <span>New Venture</span>
        </Link>

        {/* User Pill Badge (Links to Settings) */}
        <Link
          to="/dashboard/settings"
          className="flex items-center gap-2.5 bg-slate-50 hover:bg-blue-50/70 border border-slate-200 py-1.5 px-3 rounded-full shadow-xs transition-colors"
          title="Account & Settings"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#0B2545] to-[#1D4ED8] flex items-center justify-center text-xs font-bold text-white shadow-sm">
            {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="hidden md:block text-left">
            <div className="text-xs font-bold text-[#0B2545] line-clamp-1">
              {user?.full_name || 'Founder'}
            </div>
            <div className="text-[10px] font-medium text-slate-500 line-clamp-1">
              {user?.email || 'founder@ventureai.in'}
            </div>
          </div>
        </Link>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-white bg-white hover:bg-red-600 border border-slate-200 hover:border-red-600 px-3.5 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
          title="Sign out of your session"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;

