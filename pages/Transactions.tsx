import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { TransactionType } from '../types';
import { ArrowDownCircle, ArrowUpCircle, History } from 'lucide-react';

const Transactions = () => {
  const { products, transactions, recordTransaction } = useInventory();
  const [selectedProduct, setSelectedProduct] = useState<number | ''>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [type, setType] = useState<TransactionType>(TransactionType.IN);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedProduct && quantity > 0) {
      recordTransaction(Number(selectedProduct), quantity, type);
      setQuantity(1);
      setSelectedProduct('');
      alert('Transaction Recorded Successfully');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Stock Transactions</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transaction Form */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-fit">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <ArrowDownCircle size={20} className="text-indigo-600" />
            Record Movement
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Transaction Type</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setType(TransactionType.IN)}
                  className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                    type === TransactionType.IN ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  Stock IN
                </button>
                <button
                  type="button"
                  onClick={() => setType(TransactionType.OUT)}
                  className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                    type === TransactionType.OUT ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  Stock OUT
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Product</label>
              <select
                className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(Number(e.target.value))}
                required
              >
                <option value="">Select Product...</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.name} (SKU: {p.sku})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
              <input
                type="number"
                min="1"
                className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 text-white py-3 rounded-lg hover:bg-slate-800 transition-colors font-medium"
            >
              Submit Transaction
            </button>
          </form>
        </div>

        {/* Transaction History */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-2">
            <History className="text-slate-500" size={20} />
            <h2 className="text-lg font-bold text-slate-800">Recent History</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 font-semibold text-slate-600 text-sm">Time</th>
                  <th className="px-6 py-3 font-semibold text-slate-600 text-sm">Product</th>
                  <th className="px-6 py-3 font-semibold text-slate-600 text-sm">Type</th>
                  <th className="px-6 py-3 font-semibold text-slate-600 text-sm text-right">Qty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.map((t) => (
                  <tr key={t.id}>
                    <td className="px-6 py-3 text-sm text-slate-500">
                      {new Date(t.timestamp).toLocaleDateString()} {new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-6 py-3 text-sm font-medium text-slate-800">{t.productName}</td>
                    <td className="px-6 py-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                        t.type === TransactionType.IN ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {t.type}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-sm font-bold text-right text-slate-700">
                      {t.type === TransactionType.IN ? '+' : '-'}{t.quantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transactions;