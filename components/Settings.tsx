import React, { useState } from 'react';
import { Shield, Save, LogOut, Building, Globe, Lock } from 'lucide-react';

interface SettingsProps {
  onLogout: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'general' | 'security'>('general');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-fade-in">
      {/* Settings Sidebar */}
      <div className="lg:col-span-1 space-y-4">
        <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden">
          <div className="p-4 bg-dark-900/50 border-b border-dark-700">
            <h3 className="font-bold text-gray-200">قائمة الإعدادات</h3>
          </div>
          <nav className="p-2 space-y-1">
            <button
              onClick={() => setActiveTab('general')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'general' 
                  ? 'bg-gold-600/10 text-gold-500 border border-gold-500/20' 
                  : 'text-gray-400 hover:bg-dark-700 hover:text-gray-200'
              }`}
            >
              <Building className="w-4 h-4" />
              إعدادات المؤسسة
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'security' 
                  ? 'bg-gold-600/10 text-gold-500 border border-gold-500/20' 
                  : 'text-gray-400 hover:bg-dark-700 hover:text-gray-200'
              }`}
            >
              <Shield className="w-4 h-4" />
              الأمان والحساب
            </button>
          </nav>
        </div>

        <div className="bg-dark-800 rounded-2xl border border-dark-700 p-4">
            <button 
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-2 p-3 bg-red-900/20 text-red-400 rounded-xl hover:bg-red-900/30 transition-colors font-medium border border-red-900/30"
            >
            <LogOut className="w-4 h-4" />
            تسجيل الخروج
            </button>
        </div>
      </div>

      {/* Settings Content */}
      <div className="lg:col-span-3 space-y-6">
        {activeTab === 'general' && (
          <div className="bg-dark-800 rounded-2xl border border-dark-700 p-6 animate-fade-in shadow-lg shadow-black/20">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Building className="w-6 h-6 text-gold-500" />
              معلومات المؤسسة
            </h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">اسم المؤسسة</label>
                  <input type="text" defaultValue="متجر Sytx الفاخر" className="w-full p-3 border border-dark-600 rounded-xl focus:ring-1 focus:ring-gold-500 outline-none bg-dark-900 text-gray-200" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">البريد الإلكتروني الرسمي</label>
                  <input type="email" defaultValue="admin@sytx.com" className="w-full p-3 border border-dark-600 rounded-xl focus:ring-1 focus:ring-gold-500 outline-none bg-dark-900 text-gray-200" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">رقم الهاتف</label>
                  <input type="text" defaultValue="0500000000" className="w-full p-3 border border-dark-600 rounded-xl focus:ring-1 focus:ring-gold-500 outline-none bg-dark-900 text-gray-200" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">العملة الافتراضية</label>
                  <select className="w-full p-3 border border-dark-600 rounded-xl focus:ring-1 focus:ring-gold-500 outline-none bg-dark-900 text-gray-200">
                    <option>دينار جزائري (DZD)</option>
                    <option>دولار أمريكي (USD)</option>
                  </select>
                </div>
              </div>

              <div className="pt-6 border-t border-dark-700 flex justify-end">
                <button type="button" className="bg-gold-600 text-black px-8 py-3 rounded-xl font-bold hover:bg-gold-500 flex items-center gap-2 shadow-lg shadow-gold-900/20 transition-all">
                  <Save className="w-4 h-4" />
                  حفظ التغييرات
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="bg-dark-800 rounded-2xl border border-dark-700 p-6 animate-fade-in shadow-lg shadow-black/20">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Shield className="w-6 h-6 text-gold-500" />
              أمان الحساب (Admin)
            </h2>

            <div className="space-y-8">
              <div className="p-5 bg-gold-500/5 rounded-xl border border-gold-500/20 mb-6">
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-gold-500 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-gold-500">حالة الحساب: مسؤول النظام</h4>
                    <p className="text-sm text-gray-400 mt-1">الحساب مؤمن ومحمي. صلاحيات كاملة للوصول إلى قاعدة البيانات.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                 <h3 className="font-bold text-gray-300">تغيير كلمة المرور</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="password" placeholder="كلمة المرور الحالية" className="w-full p-3 border border-dark-600 rounded-xl focus:ring-1 focus:ring-gold-500 outline-none bg-dark-900 text-gray-200" />
                    <input type="password" placeholder="كلمة المرور الجديدة" className="w-full p-3 border border-dark-600 rounded-xl focus:ring-1 focus:ring-gold-500 outline-none bg-dark-900 text-gray-200" />
                 </div>
                 <div className="flex justify-end">
                    <button className="text-gold-500 font-medium text-sm hover:text-gold-400 hover:underline transition-colors">تحديث كلمة المرور</button>
                 </div>
              </div>

              <div className="pt-6 border-t border-dark-700">
                  <h3 className="font-bold text-gray-300 mb-4">سجل الدخول الأخير</h3>
                  <div className="bg-dark-900 rounded-xl p-4 text-sm text-gray-400 flex justify-between items-center border border-dark-700">
                    <div className="flex items-center gap-3">
                       <Globe className="w-4 h-4 text-gray-500" />
                       <span>Chrome on Windows 11</span>
                    </div>
                    <span className="text-gold-500 font-mono">Active Now</span>
                  </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};