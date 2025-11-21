import React, { useState, useRef } from 'react';
import { Product, UnitType } from '../types';
import { Plus, Search, Edit2, Trash2, QrCode, Filter, Upload, Image as ImageIcon, X, ScanBarcode } from 'lucide-react';

interface ProductListProps {
  products: Product[];
  onAddProduct: (p: Product) => void;
}

export const ProductList: React.FC<ProductListProps> = ({ products, onAddProduct }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const barcodeInputRef = useRef<HTMLInputElement>(null);

  const filteredProducts = products.filter(p => 
    p.name.includes(searchTerm) || p.code.includes(searchTerm)
  );

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleScanBarcode = () => {
    // Simulation of barcode scanning
    // In a real device, this would open the camera
    if (barcodeInputRef.current) {
        const randomBarcode = Math.floor(1000000000000 + Math.random() * 9000000000000).toString();
        barcodeInputRef.current.value = randomBarcode;
        barcodeInputRef.current.focus();
    }
  };

  const handleGenerateBarcode = () => {
    if (barcodeInputRef.current) {
        const generatedCode = 'SYTX-' + Math.floor(1000 + Math.random() * 9000).toString();
        barcodeInputRef.current.value = generatedCode;
    }
  };

  const handleAddSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newProduct: Product = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      code: formData.get('code') as string,
      barcode: formData.get('barcode') as string,
      category: formData.get('category') as string,
      cost: Number(formData.get('cost')),
      price: Number(formData.get('price')),
      stock: Number(formData.get('stock')),
      minStock: Number(formData.get('minStock')),
      unit: formData.get('unit') as UnitType,
      supplier: 'غير محدد', // Simplification for demo
      image: selectedImage || `https://picsum.photos/200/200?random=${Math.floor(Math.random() * 1000)}`
    };
    onAddProduct(newProduct);
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-dark-800 p-4 rounded-2xl border border-dark-700 shadow-lg shadow-black/40">
        <div className="relative w-full sm:w-96">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input
            type="text"
            placeholder="بحث عن منتج، كود، أو باركود..."
            className="w-full pr-10 pl-4 py-3 bg-dark-900 border border-dark-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-500 text-gray-200 placeholder-gray-600 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="absolute left-2 top-1/2 -translate-y-1/2 text-gold-500 hover:text-gold-400 p-1">
             <ScanBarcode className="w-5 h-5" />
          </button>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
            <button className="px-4 py-3 bg-dark-900 border border-dark-700 text-gray-400 rounded-xl hover:text-white hover:border-gray-600 transition-colors">
                <Filter className="w-5 h-5" />
            </button>
            <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto bg-gold-600 text-black px-6 py-3 rounded-xl font-bold hover:bg-gold-500 flex items-center justify-center gap-2 transition-all shadow-lg shadow-gold-900/20"
            >
            <Plus className="w-5 h-5" />
            منتج جديد
            </button>
        </div>
      </div>

      <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden shadow-lg shadow-black/20">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-dark-900 text-gray-400 font-medium text-sm uppercase tracking-wider border-b border-dark-700">
              <tr>
                <th className="px-6 py-5">المنتج</th>
                <th className="px-6 py-5">الكود</th>
                <th className="px-6 py-5">التصنيف</th>
                <th className="px-6 py-5">المخزون</th>
                <th className="px-6 py-5">السعر</th>
                <th className="px-6 py-5">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-700">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-dark-700/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg border border-dark-600 overflow-hidden bg-dark-900 flex-shrink-0">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-200">{product.name}</p>
                        <p className="text-[10px] text-gray-500 font-mono">{product.barcode}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gold-500 font-mono text-sm">{product.code}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-dark-700 text-gray-300 rounded-full text-xs font-medium border border-dark-600">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`font-bold ${product.stock <= product.minStock ? 'text-red-500' : 'text-gray-200'}`}>
                        {product.stock}
                      </span>
                      <span className="text-xs text-gray-500">{product.unit}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-200">{product.price} د.ج</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-gray-400 hover:text-gold-500 hover:bg-dark-900 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-dark-900 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredProducts.length === 0 && (
          <div className="p-16 text-center text-gray-600 flex flex-col items-center gap-4">
             <Search className="w-12 h-12 opacity-20" />
            لا توجد منتجات مطابقة للبحث
          </div>
        )}
      </div>

      {/* Add Product Modal - Dark Theme */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-dark-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-dark-700 custom-scrollbar">
            <div className="p-6 border-b border-dark-700 flex justify-between items-center sticky top-0 bg-dark-800 z-10">
              <h2 className="text-xl font-bold text-gray-100">إضافة منتج جديد</h2>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-300">✕</button>
            </div>
            <form onSubmit={handleAddSubmit} className="p-6 space-y-6">
              
              {/* Image Upload Section */}
              <div className="flex justify-center">
                <div className="relative group w-32 h-32">
                  <div className={`w-full h-full rounded-2xl border-2 border-dashed flex items-center justify-center overflow-hidden transition-all ${selectedImage ? 'border-gold-500 bg-dark-900' : 'border-dark-600 bg-dark-900/50 hover:border-gray-500'}`}>
                    {selectedImage ? (
                      <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center p-2">
                        <ImageIcon className="w-8 h-8 text-gray-600 mx-auto mb-1" />
                        <span className="text-[10px] text-gray-500">اضغط لرفع صورة</span>
                      </div>
                    )}
                  </div>
                  
                  {selectedImage ? (
                    <button 
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">اسم المنتج</label>
                  <input required name="name" placeholder="مثال: قميص رجالي فاخر" className="w-full p-3 bg-dark-900 border border-dark-600 rounded-lg focus:ring-1 focus:ring-gold-500 outline-none text-gray-200 placeholder-gray-700" />
                </div>
                
                {/* Barcode Section with Scan Button */}
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">الباركود</label>
                  <div className="flex gap-2">
                    <input 
                        required 
                        name="barcode" 
                        ref={barcodeInputRef}
                        placeholder="امسح الباركود..."
                        className="w-full p-3 bg-dark-900 border border-dark-600 rounded-lg focus:ring-1 focus:ring-gold-500 outline-none text-gray-200 font-mono" 
                    />
                    <button 
                        type="button" 
                        onClick={handleScanBarcode}
                        className="p-3 bg-gold-600/20 border border-gold-600/30 rounded-lg hover:bg-gold-600/30 text-gold-500 transition-colors" 
                        title="تصوير الباركود (الكاميرا)"
                    >
                        <ScanBarcode className="w-5 h-5"/>
                    </button>
                    <button 
                        type="button" 
                        onClick={handleGenerateBarcode}
                        className="p-3 bg-dark-700 rounded-lg hover:bg-dark-600 text-gray-400" 
                        title="توليد باركود تلقائي"
                    >
                        <QrCode className="w-5 h-5"/>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">كود المنتج (SKU)</label>
                  <input required name="code" className="w-full p-3 bg-dark-900 border border-dark-600 rounded-lg focus:ring-1 focus:ring-gold-500 outline-none text-gray-200 font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">التصنيف</label>
                  <input required name="category" placeholder="ملابس، إلكترونيات..." className="w-full p-3 bg-dark-900 border border-dark-600 rounded-lg focus:ring-1 focus:ring-gold-500 outline-none text-gray-200" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">سعر التكلفة (د.ج)</label>
                  <input required type="number" name="cost" className="w-full p-3 bg-dark-900 border border-dark-600 rounded-lg focus:ring-1 focus:ring-gold-500 outline-none text-gray-200" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">سعر البيع (د.ج)</label>
                  <input required type="number" name="price" className="w-full p-3 bg-dark-900 border border-dark-600 rounded-lg focus:ring-1 focus:ring-gold-500 outline-none text-gray-200" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">الكمية الحالية</label>
                  <input required type="number" name="stock" className="w-full p-3 bg-dark-900 border border-dark-600 rounded-lg focus:ring-1 focus:ring-gold-500 outline-none text-gray-200" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">الحد الأدنى للتنبيه</label>
                  <input required type="number" name="minStock" className="w-full p-3 bg-dark-900 border border-dark-600 rounded-lg focus:ring-1 focus:ring-gold-500 outline-none text-gray-200" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-400 mb-2">وحدة القياس</label>
                  <select name="unit" className="w-full p-3 bg-dark-900 border border-dark-600 rounded-lg focus:ring-1 focus:ring-gold-500 outline-none text-gray-200">
                    {Object.values(UnitType).map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              <div className="pt-6 flex gap-3 border-t border-dark-700 mt-4">
                <button type="submit" className="flex-1 bg-gold-600 text-black py-3 rounded-xl font-bold hover:bg-gold-500 transition-colors flex items-center justify-center gap-2">
                  <Plus className="w-5 h-5" />
                  حفظ المنتج
                </button>
                <button type="button" onClick={closeModal} className="flex-1 bg-dark-700 text-gray-300 py-3 rounded-xl font-medium hover:bg-dark-600 transition-colors">إلغاء</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};