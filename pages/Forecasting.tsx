import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { getInventoryForecast } from '../services/geminiService';
import { AIAnalysisResult } from '../types';
import { Sparkles, Loader2, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const Forecasting = () => {
  const { products } = useInventory();
  const [loading, setLoading] = useState(false);
  const [forecasts, setForecasts] = useState<AIAnalysisResult[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const handleGenerateForecast = async () => {
    setLoading(true);
    const results = await getInventoryForecast(products);
    setForecasts(results);
    setLastUpdated(new Date().toLocaleTimeString());
    setLoading(false);
  };

  // Merge product data with forecast data for the chart
  const chartData = forecasts.map(f => {
    const product = products.find(p => p.sku === f.sku);
    return {
      name: product?.name || f.sku,
      current: product?.currentStock || 0,
      predicted: f.predictedDemand
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Sparkles className="text-indigo-600" />
            AI Demand Forecasting
          </h1>
          <p className="text-slate-500 mt-1">Powered by Gemini 2.5 Flash</p>
        </div>
        <button
          onClick={handleGenerateForecast}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg shadow-indigo-200 transition-all disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
          {loading ? 'Analyzing Data...' : 'Generate Forecast'}
        </button>
      </div>

      {forecasts.length > 0 ? (
        <>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Predicted Demand vs Current Stock</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="current" stroke="#6366f1" strokeWidth={2} name="Current Stock" />
                  <Line type="monotone" dataKey="predicted" stroke="#f43f5e" strokeWidth={2} strokeDasharray="5 5" name="Predicted Demand (7 Days)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forecasts.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-slate-800">{products.find(p => p.sku === item.sku)?.name}</h4>
                    <p className="text-xs text-slate-400">SKU: {item.sku}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    item.riskLevel === 'HIGH' ? 'bg-red-100 text-red-700' :
                    item.riskLevel === 'MEDIUM' ? 'bg-orange-100 text-orange-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {item.riskLevel} RISK
                  </span>
                </div>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-1 bg-slate-50 p-2 rounded">
                    <p className="text-xs text-slate-500">Predicted Demand</p>
                    <p className="text-xl font-bold text-slate-800">{item.predictedDemand}</p>
                  </div>
                  <div className="flex-1 bg-slate-50 p-2 rounded">
                    <p className="text-xs text-slate-500">Current Stock</p>
                    <p className="text-xl font-bold text-slate-800">{products.find(p => p.sku === item.sku)?.currentStock}</p>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-slate-100">
                  <p className="text-sm text-slate-600 italic">
                    <span className="font-semibold text-indigo-600">AI Suggestion:</span> {item.recommendation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-16 text-center">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp size={32} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Ready to Forecast</h2>
          <p className="text-slate-500 mt-2 max-w-md mx-auto">
            Click the button above to send current inventory levels to our Python/AI microservice (simulated via Gemini API) for demand prediction.
          </p>
        </div>
      )}
    </div>
  );
};

export default Forecasting;