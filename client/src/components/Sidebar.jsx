import React from 'react';
import { useLocation } from 'react-router-dom';
import { LayoutDashboard, Box, ShoppingCart, LogOut } from 'lucide-react';

function Sidebar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-64 bg-slate-900 text-slate-100 min-h-screen flex flex-col border-r border-slate-800">
      <div className="p-6 border-b border-slate-800">
        <h2 className="text-lg font-bold tracking-wide text-white">Allied Enterprise</h2>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <a 
          href="/dashboard" 
          className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg font-medium transition duration-150 ${
            isActive('/dashboard') 
              ? 'bg-blue-600 text-white' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </a>

        <a 
          href="/dashboard/products" 
          className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg font-medium transition duration-150 ${
            isActive('/dashboard/products') 
              ? 'bg-blue-600 text-white' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Box size={20} />
          <span>Products Management</span>
        </a>

        <a 
          href="/dashboard/orders" 
          className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg font-medium transition duration-150 ${
            isActive('/dashboard/orders') 
              ? 'bg-blue-600 text-white' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <ShoppingCart size={20} />
          <span>Orders Matrix</span>
        </a>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-blue-400 hover:bg-blue-950/40 hover:text-blue-300 font-medium transition duration-150 text-left">
          <LogOut size={20} />
          <span>System Exit</span>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;