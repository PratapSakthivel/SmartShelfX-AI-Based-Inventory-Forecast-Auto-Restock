import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { Plus, Search, Filter } from 'lucide-react';
import { Product } from '../types';

const Inventory = () => {
  const { products, addProduct } = useInventory();
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Inventory Catalog</h1>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search by Name or SKU..."
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="px-4 py-2 border border-slate-200 rounded-lg flex items-center gap-2 text-slate-600 hover:bg-slate-50">
          <Filter size={18} />
          Filter
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-600">Product Name</th>
              <th className="px-6 py-4 font-semibold text-slate-600">SKU</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Category</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-right">Stock</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-right">Reorder Level</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredProducts.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-800">{p.name}</td>
                <td className="px-6 py-4 text-slate-500">{p.sku}</td>
                <td className="px-6 py-4 text-slate-500">{p.category}</td>
                <td className="px-6 py-4 text-slate-800 font-bold text-right">{p.currentStock}</td>
                <td className="px-6 py-4 text-slate-500 text-right">{p.reorderLevel}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    p.currentStock <= p.reorderLevel ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {p.currentStock <= p.reorderLevel ? 'Low Stock' : 'In Stock'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddModal && <AddProductModal onClose={() => setShowAddModal(false)} onAdd={addProduct} />}
    </div>
  );
};

const AddProductModal = ({ onClose, onAdd }: { onClose: () => void, onAdd: (p: Product) => void }) => {
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '', sku: '', category: '', currentStock: 0, reorderLevel: 0, price: 0, vendorId: 3
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(formData.name && formData.sku) {
      onAdd(formData as Product);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-lg p-6">
        <h2 className="text-xl font-bold mb-4">Add New Product</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input placeholder="Name" className="p-2 border rounded" required onChange={e => setFormData({...formData, name: e.target.value})} />
            <input placeholder="SKU" className="p-2 border rounded" required onChange={e => setFormData({...formData, sku: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input placeholder="Category" className="p-2 border rounded" onChange={e => setFormData({...formData, category: e.target.value})} />
            <input placeholder="Price" type="number" className="p-2 border rounded" onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-500">Initial Stock</label>
              <input type="number" className="p-2 border rounded w-full" required onChange={e => setFormData({...formData, currentStock: Number(e.target.value)})} />
            </div>
            <div>
              <label className="text-xs text-slate-500">Reorder Level</label>
              <input type="number" className="p-2 border rounded w-full" required onChange={e => setFormData({...formData, reorderLevel: Number(e.target.value)})} />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Save Product</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Inventory;