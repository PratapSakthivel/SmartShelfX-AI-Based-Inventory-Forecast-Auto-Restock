import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const Analytics = () => {
  const { products, transactions } = useInventory();

  // Data for Pie Chart (Stock by Category)
  const categoryData = products.reduce((acc: any[], curr) => {
    const existing = acc.find(a => a.name === curr.category);
    if (existing) {
      existing.value += curr.currentStock;
    } else {
      acc.push({ name: curr.category, value: curr.currentStock });
    }
    return acc;
  }, []);

  // Data for Bar Chart (Transactions per day - simplified mock logic)
  // In a real app, you'd aggregate transactions by date
  const activityData = [
    { name: 'Mon', in: 120, out: 80 },
    { name: 'Tue', in: 90, out: 130 },
    { name: 'Wed', in: 150, out: 100 },
    { name: 'Thu', in: 80, out: 90 },
    { name: 'Fri', in: 200, out: 160 },
    { name: 'Sat', in: 50, out: 30 },
    { name: 'Sun', in: 20, out: 10 },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Analytics Reports</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Stock Distribution by Category</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Weekly Stock Movement</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="in" name="Stock In" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="out" name="Stock Out" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-800">Top Moving Products</h3>
                <button className="text-indigo-600 text-sm font-medium hover:underline">Export Report</button>
            </div>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100">
                   <th className="py-2 text-slate-500 text-sm">Product Name</th>
                   <th className="py-2 text-slate-500 text-sm">Category</th>
                   <th className="py-2 text-slate-500 text-sm text-right">Turnover Rate</th>
                </tr>
              </thead>
              <tbody>
                  {products.slice(0, 3).map(p => (
                      <tr key={p.id} className="border-b border-slate-50">
                          <td className="py-3 font-medium text-slate-800">{p.name}</td>
                          <td className="py-3 text-slate-500">{p.category}</td>
                          <td className="py-3 text-right text-indigo-600 font-bold">High</td>
                      </tr>
                  ))}
              </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;