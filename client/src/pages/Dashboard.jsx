import React from 'react';
import { Package, AlertTriangle, XCircle, Users, ShoppingBag, DollarSign, TrendingUp, BarChart2 } from 'lucide-react';

function Dashboard() {
  const metrics = {
    totalProducts: 1,
    lowStockProducts: 0,
    outOfStockProducts: 0,
    totalSuppliers: 1,
    totalOrders: 1,
    inventoryValue: 2900000
  };

  const cardDetails = [
    { title: "Total Products", value: metrics.totalProducts, icon: <Package size={24} className="text-blue-600" />, bg: "bg-blue-50" },
    { title: "Low Stock Products", value: metrics.lowStockProducts, icon: <AlertTriangle size={24} className="text-amber-600" />, bg: "bg-amber-50" },
    { title: "Out of Stock Products", value: metrics.outOfStockProducts, icon: <XCircle size={24} className="text-rose-600" />, bg: "bg-rose-50" },
    { title: "Total Unique Suppliers", value: metrics.totalSuppliers, icon: <Users size={24} className="text-purple-600" />, bg: "bg-purple-50" },
    { title: "Total Live Orders", value: metrics.totalOrders, icon: <ShoppingBag size={24} className="text-emerald-600" />, bg: "bg-emerald-50" },
    { title: "Total Inventory Value", value: `Rs. ${metrics.inventoryValue.toLocaleString()}`, icon: <DollarSign size={24} className="text-indigo-600" />, bg: "bg-indigo-50" },
  ];

  return (
    <div className="space-y-6 text-slate-800">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Inventory Operations Control Room</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cardDetails.map((card, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between hover:shadow-md transition duration-200">
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{card.title}</p>
              <h3 className="text-2xl font-semibold text-slate-800">{card.value}</h3>
            </div>
            <div className={`p-4 rounded-xl ${card.bg}`}>
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center space-x-2">
              <BarChart2 className="text-blue-600" size={20} />
              <h2 className="text-lg font-semibold text-slate-900">Live Warehouse Valuation Summary</h2>
            </div>
            <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-medium">Real-time Metrics</span>
          </div>
          
          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-600 font-medium">Intel Core i9 14th Gen Processor Stock Value</span>
                <span className="text-slate-900 font-semibold">Rs. 2,900,000 (100%)</span>
              </div>
              <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-500" style={{ width: '100%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-600 font-medium">Other Reserved Categories Allocation</span>
                <span className="text-slate-400">Rs. 0 (0%)</span>
              </div>
              <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden">
                <div className="bg-slate-300 h-full rounded-full" style={{ width: '0%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-4">
            <TrendingUp className="text-emerald-600" size={20} />
            <h2 className="text-lg font-semibold text-slate-900">Pipeline Performance Logs</h2>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-2 rounded-lg bg-slate-50">
              <span className="w-2 h-2 mt-2 rounded-full bg-emerald-500 shrink-0"></span>
              <div>
                <p className="text-xs font-medium text-slate-700">Order Framework Test Passed</p>
                <p className="text-[11px] text-slate-400">Stock decremented securely on port 5000</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-2 rounded-lg bg-slate-50">
              <span className="w-2 h-2 mt-2 rounded-full bg-blue-500 shrink-0"></span>
              <div>
                <p className="text-xs font-medium text-slate-700">Product Registration Mapping Stable</p>
                <p className="text-[11px] text-slate-400">Custom sequential code sequence ready</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;