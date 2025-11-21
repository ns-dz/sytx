import React, { useState } from 'react';
import { Product, MovementType, Movement } from '../types';
import { ArrowDownLeft, ArrowUpRight, Check, History } from 'lucide-react';

interface InventoryMovementProps {
  products: Product[];
  onMove: (m: Movement) => void;
}

export const InventoryMovement: React.FC<InventoryMovementProps> = ({ products, onMove }) => {
  const [type, setType] = useState<MovementType>(MovementType.OUT);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [success, setSuccess] = useState(false);

  const selectedProduct = products.find(p => p.id === selectedProductId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    const movement: Movement = {
      id: Math.random().toString(36).substr(2, 9),
      productId: selectedProductId,
      type,
      quantity,
      date: new Date().toISOString(),
      notes
    };

    onMove(movement);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    
    // Reset partial form
    setQuantity(1);
    setNotes('');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden shadow-xl shadow-black/30">
        <div className="p-6 border-b border-dark-700 bg-dark-900/50 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-100">تسجيل حركة مخزون</h2>
            <p className="text-gray-500 text-xs mt-1">إدخال عمليات البيع والشراء يدوياً</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center border border-dark-700">
            <History className="w-5 h-5 text-gold-500" />
          </div>
        </div>
        
        <div className="p-8">
          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => setType(MovementType.OUT)}
              className={`flex-1 py-4 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all ${
                type === MovementType.OUT 
                  ? 'bg-red-500/10 border-red-500/50 text-red-500' 
                  : 'bg-dark-900 border-dark-700 text-gray-500 hover:bg-dark-700'
              }`}
            >
              <ArrowUpRight className="w-5 h-5" />
              صرف (OUT)
            </button>
            <button 
              onClick={() => setType(MovementType.IN)}
              className={`flex-1 py-4 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all ${
                type === MovementType.IN 
                  ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500' 
                  : 'bg-dark-900 border-dark-700 text-gray-500 hover:bg-dark-700'
              }`}
            >
              <ArrowDownLeft className="w-5 h-5" />
              توريد (IN)
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-2">المنتج</label>
              <select 
                required
                className="w-full p-4 bg-dark-900 border border-dark-600 rounded-xl focus:ring-1 focus:ring-gold-500 outline-none text-gray-200 appearance-none"
                value={selectedProductId}
                onChange={e => setSelectedProductId(e.target.value)}
              >
                <option value="">اختر المنتج من القائمة...</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} (المتوفر: {p.stock} {p.unit})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-2">الكمية</label>
                <input 
                  type="number" 
                  min="1" 
                  required
                  className="w-full p-4 bg-dark-900 border border-dark-600 rounded-xl focus:ring-1 focus:ring-gold-500 outline-none text-gray-200 font-mono"
                  value={quantity}
                  onChange={e => setQuantity(Number(e.target.value))}
                />
              </div>
              <div className="flex items-end pb-4 text-sm text-gray-500">
                {selectedProduct && (
                   <span className="bg-dark-900 px-3 py-2 rounded-lg border border-dark-700 text-xs">الرصيد بعد العملية: <strong className="text-gold-500 text-sm mx-1">{type === MovementType.IN ? selectedProduct.stock + quantity : selectedProduct.stock - quantity}</strong> {selectedProduct.unit}</span>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-400 mb-2">ملاحظات / مرجع</label>
              <textarea 
                rows={3}
                className="w-full p-4 bg-dark-900 border border-dark-600 rounded-xl focus:ring-1 focus:ring-gold-500 outline-none text-gray-200"
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="رقم الفاتورة، سبب التلف، ملاحظات إضافية..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={!selectedProductId}
              className={`w-full py-4 rounded-xl font-bold text-black shadow-lg transition-all flex items-center justify-center gap-2 mt-4 ${
                success ? 'bg-emerald-500 text-white' : 'bg-gold-600 hover:bg-gold-500 disabled:bg-dark-700 disabled:text-gray-500'
              }`}
            >
              {success ? <><Check className="w-5 h-5"/> تم التسجيل بنجاح</> : 'تأكيد وحفظ العملية'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};