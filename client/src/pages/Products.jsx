import React, { useState } from 'react';
import { Search, Filter, ArrowLeft, ArrowRight, Plus } from 'lucide-react';

function Products() {
  const sampleProducts = [
    {
      code: "ASE-PRD-0001",
      name: "Intel Core i9 14th Gen Processor",
      category: "Hardware",
      supplier: "Allied Tech Distributor",
      purchasePrice: 145000,
      sellingPrice: 160000,
      quantity: 20,
      minStock: 5
    }
  ];

  return (
    <div className="space-y-6 text-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Products Stock Repository</h1>
        </div>
        <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition duration-150 self-start">
          <Plus size={18} />
          <span>Add New Product</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between">
        
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by Product Code or Title..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50/50 text-slate-800 text-sm"
          />
        </div>

        <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
          <div className="flex items-center space-x-2 bg-slate-100 px-3 py-2 rounded-lg text-slate-600 text-sm font-medium">
            <Filter size={16} />
            <span>Category Filter:</span>
          </div>
          <select className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700">
            <option>All Categories</option>
            <option>Hardware</option>
            <option>Software Licensing</option>
          </select>
        </div>

      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-slate-200 uppercase text-[11px] font-semibold tracking-wider border-b border-slate-800">
                <th className="py-4 px-6">Product Code</th>
                <th className="py-4 px-6">Product Name</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Supplier</th>
                <th className="py-4 px-6 text-right">Purchase Price</th>
                <th className="py-4 px-6 text-right">Selling Price</th>
                <th className="py-4 px-6 text-center">In-Stock Qty</th>
                <th className="py-4 px-6 text-center">Status Badge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {sampleProducts.map((product, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition duration-100">
                  <td className="py-4 px-6 font-mono font-semibold text-blue-600">{product.code}</td>
                  <td className="py-4 px-6 font-medium text-slate-900">{product.name}</td>
                  <td className="py-4 px-6 text-slate-500">{product.category}</td>
                  <td className="py-4 px-6 text-slate-600">{product.supplier}</td>
                  <td className="py-4 px-6 text-right font-mono text-slate-500">Rs. {product.purchasePrice.toLocaleString()}</td>
                  <td className="py-4 px-6 text-right font-mono font-semibold text-slate-900">Rs. {product.sellingPrice.toLocaleString()}</td>
                  <td className="py-4 px-6 text-center font-mono font-semibold text-slate-800">{product.quantity}</td>
                  <td className="py-4 px-6 text-center">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Active Healthy Stock
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500">Showing 1 to 1 of 1 registered records</span>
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

export default Products;