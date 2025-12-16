import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { AlertTriangle, Package, TrendingUp, ShoppingCart } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DashboardCard = ({ title, value, icon: Icon, color, subtext }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800 mt-2">{value}</h3>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="text-white" size={24} />
      </div>
    </div>
    {subtext && <p className="text-xs text-slate-400 mt-4">{subtext}</p>}
  </div>
);

const Dashboard = () => {
  const { products, purchaseOrders, transactions } = useInventory();

  const lowStockCount = products.filter(p => p.currentStock <= p.reorderLevel).length;
  const totalStock = products.reduce((acc, curr) => acc + curr.currentStock, 0);
  const pendingOrders = purchaseOrders.filter(po => po.status === 'PENDING').length;

  const chartData = products.slice(0, 5).map(p => ({
    name: p.name.split(' ')[0], // Short name
    stock: p.currentStock,
    reorder: p.reorderLevel
  }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard 
          title="Total Inventory" 
          value={totalStock} 
          icon={Package} 
          color="bg-blue-500" 
          subtext={`${products.length} Unique Products`}
        />
        <DashboardCard 
          title="Low Stock Alerts" 
          value={lowStockCount} 
          icon={AlertTriangle} 
          color="bg-red-500" 
          subtext="Items below reorder level"
        />
        <DashboardCard 
          title="Pending POs" 
          value={pendingOrders} 
          icon={ShoppingCart} 
          color="bg-orange-500" 
          subtext="Awaiting vendor approval"
        />
        <DashboardCard 
          title="Transactions (24h)" 
          value={transactions.length} 
          icon={TrendingUp} 
          color="bg-green-500" 
          subtext="Stock movement activity"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Inventory vs Reorder Levels</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="stock" fill="#6366f1" name="Current Stock" radius={[4, 4, 0, 0]} />
                <Bar dataKey="reorder" fill="#f87171" name="Reorder Level" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Low Stock Alerts</h3>
          <div className="space-y-3">
            {products.filter(p => p.currentStock <= p.reorderLevel).slice(0, 5).map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
                <div className="flex items-center gap-3">
                  <AlertTriangle size={18} className="text-red-500" />
                  <div>
                    <p className="font-medium text-slate-800">{p.name}</p>
                    <p className="text-xs text-red-600">SKU: {p.sku}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-red-700">{p.currentStock} / {p.reorderLevel}</p>
                  <p className="text-xs text-red-500">Stock / Reorder</p>
                </div>
              </div>
            ))}
            {lowStockCount === 0 && (
              <p className="text-center text-slate-400 py-8">No alerts. Stock levels are healthy.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;