import React from 'react';
import { ShoppingBag, Calendar, User, Mail, DollarSign, ArrowLeft, ArrowRight } from 'lucide-react';

function Orders() {
  const sampleOrders = [
    {
      orderId: "6a50d20d3202ed00e68feb3b",
      customerName: "Allied Retailers Alpha",
      customerEmail: "retail@allied.com",
      productName: "Intel Core i9 14th Gen Processor",
      quantity: 5,
      totalAmount: 800000,
      orderStatus: "Pending",
      orderDate: "2026-07-10"
    }
  ];

  return (
    <div className="space-y-6 text-slate-800">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Corporate Orders Ledger</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-slate-200 uppercase text-[11px] font-semibold tracking-wider border-b border-slate-800">
                <th className="py-4 px-6">Order ID</th>
                <th className="py-4 px-6">Customer Details</th>
                <th className="py-4 px-6">Ordered Product</th>
                <th className="py-4 px-6 text-center">Qty</th>
                <th className="py-4 px-6 text-right">Total Bill Amount</th>
                <th className="py-4 px-6 text-center">Order Date</th>
                <th className="py-4 px-6 text-center">Execution Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {sampleOrders.map((order, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition duration-100">
                  <td className="py-4 px-6 font-mono text-xs text-slate-500 font-semibold">{order.orderId}</td>
                 
                  <td className="py-4 px-6 space-y-0.5">
                    <div className="flex items-center space-x-1.5 font-semibold text-slate-900">
                      <User size={14} className="text-slate-400" />
                      <span>{order.customerName}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-xs text-slate-400">
                      <Mail size={12} />
                      <span>{order.customerEmail}</span>
                    </div>
                  </td>
                 
                  <td className="py-4 px-6 font-medium text-slate-700">{order.productName}</td>
                 
                  <td className="py-4 px-6 text-center font-mono font-semibold text-slate-800">{order.quantity}</td>
                 
                  <td className="py-4 px-6 text-right font-mono font-semibold text-blue-600 text-base">
                    Rs. {order.totalAmount.toLocaleString()}
                  </td>
                 
                  <td className="py-4 px-6 text-center text-slate-500 font-mono text-xs">
                    <div className="flex items-center justify-center space-x-1">
                      <Calendar size={12} />
                      <span>{order.orderDate}</span>
                    </div>
                  </td>
                 
                  <td className="py-4 px-6 text-center">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 uppercase tracking-wide">
                      {order.orderStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500">Showing 1 to 1 of 1 execution logs</span>
          <div className="flex items-center space-x-2">
            <button className="p-1.5 border border-slate-200 rounded-lg bg-white text-slate-400 cursor-not-allowed" disabled>
              <ArrowLeft size={16} />
            </button>
            <span className="text-xs font-semibold px-3 py-1.5 bg-blue-50 text-blue-600 rounded-md border border-blue-200">1</span>
            <button className="p-1.5 border border-slate-200 rounded-lg bg-white text-slate-400 cursor-not-allowed" disabled>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Orders;