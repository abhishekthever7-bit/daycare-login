import React, { useState } from 'react';

function App() {
  // State to hold the input values
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    // Background Wrapper with Gradient
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-300 via-teal-100 to-yellow-50 p-4 font-sans">
      
      {/* Logo & Header */}
      <div className="flex flex-col items-center mb-6 text-white text-center">
        <div className="bg-white p-3 rounded-2xl mb-3 shadow-md">
          <span className="text-blue-400 text-3xl">💙</span> 
        </div>
        <h1 className="text-3xl font-bold text-gray-800">Little Dreamers Daycare</h1>
        <p className="text-gray-600 mt-1">Welcome back! Please sign in to continue.</p>
      </div>

      {/* Login Card */}
      <div className="bg-white w-full max-w-md rounded-[2rem] shadow-2xl p-10">
        <button className="text-gray-400 text-sm mb-8 flex items-center hover:text-gray-600 transition-colors">
          <span className="mr-2">←</span> Change Role
        </button>

        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center">
            <span className="text-teal-500 text-xl">👤</span>
          </div>
          Staff Login
        </h2>

        {/* Form Fields */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Email</label>
            <input 
              type="email" 
              placeholder="your.email@example.com"
              className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Password</label>
            <div className="relative">
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span className="absolute right-5 top-4 text-gray-400 cursor-pointer hover:text-gray-600">👁️</span>
            </div>
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between text-sm px-1">
            <label className="flex items-center gap-2 text-gray-500 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-400 focus:ring-blue-400" /> 
              <span className="group-hover:text-gray-700">Remember me</span>
            </label>
            <a href="#" className="text-blue-500 font-semibold hover:text-blue-600 transition-colors">Forgot password?</a>
          </div>

          {/* Sign In Button */}
          <button 
            className="w-full bg-blue-400 hover:bg-blue-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-100 transition-all active:scale-[0.98]"
            onClick={() => alert(`Trying to login with: ${email}`)}
          >
            Sign In
          </button>
        </div>

        {/* Footer Hint */}
        <div className="mt-10 pt-6 border-t border-gray-50 text-center">
          <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
            Demo credentials
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Use any email/password combination
          </p>
        </div>
      </div>

      {/* Floating Help Icon */}
      <div className="fixed bottom-8 right-8 bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-xl cursor-pointer text-gray-400 hover:text-gray-600 transition-all hover:-translate-y-1">
        <span className="text-xl font-bold">?</span>
      </div>
    </div>
  );
}

export default App;