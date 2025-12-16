import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { CheckCircle, Clock, ShoppingBag } from 'lucide-react';
import { POStatus } from '../types';

const PurchaseOrders = () => {
  const { products, purchaseOrders, createPurchaseOrder } = useInventory();

  // Identify items that need restocking
  const suggestedRestocks = products.filter(p => p.currentStock <= p.reorderLevel);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Purchase Orders</h1>

      {suggestedRestocks.length > 0 && (
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6">
          <h2 className="text-lg font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <ShoppingBag size={20} />
            Auto-Restock Recommendations
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-sm text-indigo-800">Product</th>
                  <th className="px-4 py-2 text-sm text-indigo-800">Current</th>
                  <th className="px-4 py-2 text-sm text-indigo-800">Reorder Level</th>
                  <th className="px-4 py-2 text-sm text-indigo-800">Suggested Qty</th>
                  <th className="px-4 py-2 text-sm text-indigo-800">Action</th>
                </tr>
              </thead>
              <tbody>
                {suggestedRestocks.map(p => {
                  const suggestedQty = p.reorderLevel * 2 - p.currentStock; // Simple logic
                  const isPending = purchaseOrders.some(po => po.productId === p.id && po.status === POStatus.PENDING);
                  
                  return (
                    <tr key={p.id} className="border-t border-indigo-100">
                      <td className="px-4 py-3 font-medium text-indigo-900">{p.name}</td>
                      <td className="px-4 py-3 text-indigo-700">{p.currentStock}</td>
                      <td className="px-4 py-3 text-indigo-700">{p.reorderLevel}</td>
                      <td className="px-4 py-3 font-bold text-indigo-900">{suggestedQty}</td>
                      <td className="px-4 py-3">
                        {isPending ? (
                          <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded font-bold">Pending</span>
                        ) : (
                          <button 
                            onClick={() => {
                              createPurchaseOrder(p.id, suggestedQty);
                              alert(`PO Created for ${p.name}`);
                            }}
                            className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded hover:bg-indigo-700 transition-colors"
                          >
                            Create PO
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800">Order History</h2>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-600">PO ID</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Product</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Quantity</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Date</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {purchaseOrders.map((po) => {
              const product = products.find(p => p.id === po.productId);
              return (
                <tr key={po.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-500">PO-{po.id.toString().padStart(4, '0')}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{product?.name || 'Unknown'}</td>
                  <td className="px-6 py-4 text-slate-800">{po.quantity}</td>
                  <td className="px-6 py-4 text-slate-500">{new Date(po.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-bold w-fit ${
                      po.status === POStatus.APPROVED ? 'bg-green-100 text-green-700' :
                      po.status === POStatus.PENDING ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {po.status === POStatus.APPROVED ? <CheckCircle size={12}/> : <Clock size={12}/>}
                      {po.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PurchaseOrders;