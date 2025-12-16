import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInventory } from '../context/InventoryContext';
import { UserRole } from '../types';
import { Box } from 'lucide-react';

const Login = () => {
  const { login, user } = useInventory();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@smartshelfx.com');
  const [role, setRole] = useState<UserRole>(UserRole.ADMIN);

  // Redirect to Dashboard if user is logged in
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, role);
    // The useEffect above will detect the user change and redirect
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="bg-indigo-600 p-8 text-center">
          <div className="mx-auto w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4">
            <Box className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-white">SmartShelfX</h1>
          <p className="text-indigo-100 mt-2">Next-Gen AI Inventory System</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              <option value={UserRole.ADMIN}>Admin</option>
              <option value={UserRole.MANAGER}>Warehouse Manager</option>
              <option value={UserRole.VENDOR}>Vendor</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-all transform hover:scale-[1.02]"
          >
            Sign In
          </button>

          <div className="mt-6 text-center text-xs text-gray-400">
             © 2024 SmartShelfX Infosys Project
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;