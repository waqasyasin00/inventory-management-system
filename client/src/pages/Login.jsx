import React from 'react';

function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-slate-800 mb-6">Allied Software Engineers - Login</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1">Email Address</label>
            <input type="email" placeholder="name@alliedsoftware.com" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1">Password</label>
            <input type="password" placeholder="••••••••" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800" />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition duration-200">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;