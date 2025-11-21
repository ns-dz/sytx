import React, { useState } from 'react';
import { Product, Movement } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { TrendingUp, AlertTriangle, Package, DollarSign, Sparkles, Loader2, PlusCircle, ArrowUpRight } from 'lucide-react';
import { getInventoryAnalysis } from '../services/geminiService';

interface DashboardProps {
  products: Product[];
  movements: Movement[];
  onNavigateToProducts: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ products, movements, onNavigateToProducts }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  // Stats Calculation
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const totalValue = products.reduce((sum, p) => sum + (p.stock * p.cost), 0);
  const lowStockItems = products.filter(p => p.stock <= p.minStock);
  
  // Chart Data Preparation (Top 5 products by stock value)
  const chartData = products
    .map(p => ({ name: p.name.split(' ').slice(0, 2).join(' '), value: p.stock * p.cost }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  const handleAIAnalysis = async () => {
    setIsLoadingAI(true);
    const result = await getInventoryAnalysis(products, movements);
    setAnalysis(result);
    setIsLoadingAI(false);
  };

  const hasData = products.length > 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="إجمالي المخزون" 
          value={totalStock.toLocaleString()} 
          icon={<Package className="w-6 h-6 text-black" />} 
          color="bg-gold-500" 
        />
        <StatCard 
          title="قيمة المخزون" 
          value={`${totalValue.toLocaleString()} د.ج`} 
          icon={<DollarSign className="w-6 h-6 text-black" />} 
          color="bg-white" 
        />
        <StatCard 
          title="تنبيهات النواقص" 
          value={lowStockItems.length.toString()} 
          icon={<AlertTriangle className="w-6 h-6 text-white" />} 
          color="bg-red-600" 
        />
        <StatCard 
          title="حركات هذا الشهر" 
          value={movements.length.toString()} 
          icon={<TrendingUp className="w-6 h-6 text-black" />} 
          color="bg-gray-400" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-dark-800 rounded-2xl p-6 border border-dark-700 relative overflow-hidden shadow-lg shadow-black/50">
          <h3 className="text-lg font-bold mb-6 text-gray-200 flex justify-between items-center">
            <span>أعلى المنتجات قيمة</span>
            <span className="text-xs font-normal text-gray-500 bg-dark-900 px-2 py-1 rounded border border-dark-700">تحليل مالي</span>
          </h3>
          
          {!hasData ? (
            <div className="h-[300px] w-full flex flex-col items-center justify-center text-gray-600 bg-dark-900/50 rounded-xl border border-dashed border-dark-700">
              <Package className="w-12 h-12 mb-3 opacity-30" />
              <p>لا توجد بيانات لعرض الرسم البياني</p>
              <button onClick={onNavigateToProducts} className="mt-4 text-gold-500 font-medium flex items-center gap-1 hover:underline hover:text-gold-400">
                <PlusCircle className="w-4 h-4" />
                إضافة منتجات
              </button>
            </div>
          ) : (
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                  <XAxis dataKey="name" tick={{fill: '#9ca3af', fontSize: 12}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fill: '#9ca3af', fontSize: 12}} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', borderRadius: '8px', border: '1px solid #333', color: '#fff' }}
                    itemStyle={{ color: '#D4AF37' }}
                    cursor={{fill: '#ffffff10'}}
                  />
                  <Bar dataKey="value" fill="#D4AF37" radius={[4, 4, 0, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* AI Section */}
        <div className="bg-gradient-to-b from-dark-800 to-black text-white rounded-2xl shadow-lg shadow-black/50 p-6 flex flex-col border border-dark-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center gap-2 text-gold-500">
              <Sparkles className="w-5 h-5" />
              المساعد الذكي
            </h3>
            <span className="px-2 py-0.5 rounded bg-gold-500/10 text-gold-500 text-[10px] border border-gold-500/20">GEMINI AI</span>
          </div>
          
          <div className="flex-1 overflow-y-auto mb-4 text-sm leading-relaxed text-gray-300 bg-dark-900/80 p-4 rounded-xl border border-dark-700 min-h-[200px] scrollbar-thin scrollbar-thumb-gray-700">
            {!hasData ? (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-50 gap-3">
                 <div className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center">
                    <Package className="w-5 h-5" />
                 </div>
                 <p>الرجاء إضافة منتجات لتمكين التحليل الذكي.</p>
              </div>
            ) : analysis ? (
              <div className="whitespace-pre-wrap animate-fade-in">{analysis}</div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full gap-3 opacity-50">
                <Sparkles className="w-8 h-8 text-gold-500/50" />
                <p>اضغط الزر لتحليل المخزون</p>
              </div>
            )}
          </div>

          <button
            onClick={handleAIAnalysis}
            disabled={isLoadingAI || !hasData}
            className="w-full py-3 bg-gold-600 hover:bg-gold-500 text-black disabled:bg-dark-700 disabled:text-gray-600 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-gold-900/20"
          >
            {isLoadingAI ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                جاري المعالجة...
              </>
            ) : (
              <>
                تحليل البيانات الآن
                <ArrowUpRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color }: { title: string, value: string, icon: React.ReactNode, color: string }) => (
  <div className="bg-dark-800 p-6 rounded-2xl border border-dark-700 flex items-center justify-between hover:border-dark-600 transition-all group shadow-lg shadow-black/30">
    <div>
      <p className="text-xs text-gray-400 font-medium mb-1 tracking-wide uppercase">{title}</p>
      <h3 className="text-2xl font-bold text-gray-100 group-hover:text-gold-500 transition-colors">{value}</h3>
    </div>
    <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
      {icon}
    </div>
  </div>
);