import React, { useState, useEffect } from 'react';
import { MOCK_PRODUCTS } from './constants';
import { Product, Movement, MovementType } from './types';
import { Dashboard } from './components/Dashboard';
import { ProductList } from './components/ProductList';
import { InventoryMovement } from './components/InventoryMovement';
import { Login } from './components/Login';
import { Settings } from './components/Settings';
import { LayoutDashboard, Box, ArrowLeftRight, Settings as SettingsIcon, Bell, User, Menu, X, LogOut, Crown } from 'lucide-react';

enum Tab {
  DASHBOARD = 'dashboard',
  PRODUCTS = 'products',
  INVENTORY = 'inventory',
  SETTINGS = 'settings'
}

export default function App() {
  // Initialize auth state from localStorage to persist login across refreshes
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('sytx_auth_token') === 'valid';
  });
  
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [movements, setMovements] = useState<Movement[]>([]);

  const handleLoginSuccess = (rememberMe: boolean) => {
    setIsAuthenticated(true);
    if (rememberMe) {
      localStorage.setItem('sytx_auth_token', 'valid');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab(Tab.DASHBOARD);
    localStorage.removeItem('sytx_auth_token');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLoginSuccess} />;
  }

  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  const handleMovement = (newMovement: Movement) => {
    setMovements(prev => [newMovement, ...prev]);
    // Update local stock
    setProducts(prev => prev.map(p => {
      if (p.id === newMovement.productId) {
        return {
          ...p,
          stock: newMovement.type === MovementType.IN 
            ? p.stock + newMovement.quantity 
            : p.stock - newMovement.quantity
        };
      }
      return p;
    }));
  };

  const NavItem = ({ tab, label, icon: Icon }: { tab: Tab, label: string, icon: any }) => (
    <button
      onClick={() => { setActiveTab(tab); setIsMobileMenuOpen(false); }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${
        activeTab === tab 
          ? 'bg-gradient-to-r from-gold-600/20 to-transparent text-gold-400 border-r-2 border-gold-500' 
          : 'text-gray-400 hover:text-gray-100 hover:bg-white/5'
      }`}
      title={label}
    >
      <Icon className={`w-5 h-5 transition-transform duration-300 flex-shrink-0 ${activeTab === tab ? 'scale-110 text-gold-500' : 'group-hover:scale-110'}`} />
      <span className={`font-medium relative z-10 whitespace-nowrap transition-opacity duration-300 ${isSidebarCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-dark-900 overflow-hidden font-sans text-gray-200">
      {/* Sidebar (Desktop) - Luxury Black Theme */}
      <aside 
        className={`hidden md:flex bg-black flex-col shrink-0 z-20 border-l border-dark-800 transition-all duration-500 ease-in-out ${
          isSidebarCollapsed ? 'w-0 border-none opacity-0 overflow-hidden' : 'w-72 opacity-100'
        }`}
      >
        <div 
          className="p-8 pb-6 flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => setIsSidebarCollapsed(true)}
          title="تصغير القائمة"
        >
          <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center rotate-3 shadow-lg shadow-gold-500/20 flex-shrink-0">
             <Crown className="w-6 h-6 text-black" />
          </div>
          <div className={`transition-opacity duration-300 ${isSidebarCollapsed ? 'opacity-0' : 'opacity-100'}`}>
            <h1 className="text-2xl font-black tracking-tighter text-white">
              SYTX
            </h1>
            <p className="text-[10px] text-gold-500 font-bold tracking-widest uppercase">Inventory</p>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-hidden">
          <NavItem tab={Tab.DASHBOARD} label="لوحة التحكم" icon={LayoutDashboard} />
          <NavItem tab={Tab.PRODUCTS} label="إدارة المنتجات" icon={Box} />
          <NavItem tab={Tab.INVENTORY} label="حركة المخزون" icon={ArrowLeftRight} />
          <div className="pt-4 mt-4 border-t border-dark-800">
             <NavItem tab={Tab.SETTINGS} label="الإعدادات" icon={SettingsIcon} />
          </div>
        </nav>

        <div className={`p-4 m-4 rounded-xl bg-dark-800 border border-dark-700 shadow-lg transition-all duration-300 overflow-hidden whitespace-nowrap ${isSidebarCollapsed ? 'opacity-0' : 'opacity-100'}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center text-gold-500 border border-gold-500/30 flex-shrink-0">
               <User className="w-5 h-5" />
            </div>
            <div className="overflow-hidden flex-1">
              <p className="text-sm font-bold text-gray-200 truncate">Admin</p>
              <p className="text-xs text-gray-500 truncate">admin@sytx.com</p>
            </div>
            <button onClick={handleLogout} className="text-gray-500 hover:text-red-400 transition-colors">
               <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative z-10 bg-dark-900">
        {/* Header */}
        <header className="bg-dark-900/90 backdrop-blur-md border-b border-dark-800 h-20 flex items-center justify-between px-6 md:px-8 shrink-0 z-10 sticky top-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden p-2 text-gray-400 hover:bg-dark-800 rounded-lg transition-colors">
              <Menu className="w-6 h-6" />
            </button>
            
            {/* Logo acts as expand button when sidebar is collapsed */}
            <div 
              className={`items-center gap-2 cursor-pointer transition-all duration-300 ${isSidebarCollapsed ? 'flex' : 'flex md:hidden'}`}
              onClick={() => setIsSidebarCollapsed(false)}
              title="إظهار القائمة"
            >
               {isSidebarCollapsed && <Crown className="w-6 h-6 text-gold-500 hidden md:block animate-fade-in" />}
               <span className="font-black text-2xl text-white tracking-tight">SYTX</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-2 text-gray-400 text-xs font-mono bg-dark-800 px-4 py-2 rounded-full border border-dark-700">
             <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse"></span>
             SYSTEM ONLINE
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button className="p-2.5 text-gray-400 hover:text-gold-400 transition-all hover:bg-dark-800 rounded-xl relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2.5 w-2 h-2 bg-gold-500 rounded-full"></span>
              </button>
            </div>
            <div className="w-10 h-10 md:hidden rounded-full bg-dark-800 flex items-center justify-center text-gold-500 border border-dark-700">
              <User className="w-5 h-5" />
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth no-scrollbar">
          <div className="max-w-7xl mx-auto pb-12">
            <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold text-white tracking-tight flex items-center gap-2">
                  {activeTab === Tab.DASHBOARD && <LayoutDashboard className="w-8 h-8 text-gold-500" />}
                  {activeTab === Tab.PRODUCTS && <Box className="w-8 h-8 text-gold-500" />}
                  {activeTab === Tab.INVENTORY && <ArrowLeftRight className="w-8 h-8 text-gold-500" />}
                  {activeTab === Tab.SETTINGS && <SettingsIcon className="w-8 h-8 text-gold-500" />}
                  
                  <span>
                    {activeTab === Tab.DASHBOARD && 'نظرة عامة'}
                    {activeTab === Tab.PRODUCTS && 'قائمة المنتجات'}
                    {activeTab === Tab.INVENTORY && 'حركة المخزون'}
                    {activeTab === Tab.SETTINGS && 'إعدادات النظام'}
                  </span>
                </h2>
                <p className="text-gray-500 mt-1 text-sm">
                  {activeTab === Tab.DASHBOARD && 'إحصائيات وتحليلات الأداء المباشرة'}
                  {activeTab === Tab.PRODUCTS && 'إدارة قاعدة بيانات المنتجات والمخزون'}
                  {activeTab === Tab.INVENTORY && 'تسجيل عمليات البيع والشراء والتسوية'}
                  {activeTab === Tab.SETTINGS && 'تخصيص الملف الشخصي وخيارات التطبيق'}
                </p>
              </div>
            </div>

            <div className="animate-fade-in-up">
              {activeTab === Tab.DASHBOARD && (
                <Dashboard 
                  products={products} 
                  movements={movements} 
                  onNavigateToProducts={() => setActiveTab(Tab.PRODUCTS)}
                />
              )}
              
              {activeTab === Tab.PRODUCTS && (
                <ProductList products={products} onAddProduct={handleAddProduct} />
              )}

              {activeTab === Tab.INVENTORY && (
                <InventoryMovement products={products} onMove={handleMovement} />
              )}

              {activeTab === Tab.SETTINGS && (
                <Settings onLogout={handleLogout} />
              )}
            </div>
          </div>
        </main>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex justify-end">
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={() => setIsMobileMenuOpen(false)}></div>
            <div className="relative w-72 bg-dark-900 h-full flex flex-col p-6 animate-fade-in-right shadow-2xl border-r border-dark-800">
              <button onClick={() => setIsMobileMenuOpen(false)} className="absolute left-4 top-4 p-2 text-gray-500 hover:text-white bg-dark-800 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
              <div className="mb-10 mt-4">
                <h1 className="text-3xl font-black text-gold-500">SYTX</h1>
                <p className="text-xs text-gray-500 mt-2">نظام إدارة المخزون</p>
              </div>
              <nav className="space-y-3">
                <NavItem tab={Tab.DASHBOARD} label="لوحة التحكم" icon={LayoutDashboard} />
                <NavItem tab={Tab.PRODUCTS} label="المنتجات" icon={Box} />
                <NavItem tab={Tab.INVENTORY} label="حركة المخزون" icon={ArrowLeftRight} />
                <NavItem tab={Tab.SETTINGS} label="الإعدادات" icon={SettingsIcon} />
              </nav>
              <div className="mt-auto pt-8 border-t border-dark-800">
                 <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-4 text-red-400 hover:bg-red-900/10 hover:text-red-300 rounded-xl transition-all font-medium"
                >
                  <LogOut className="w-5 h-5" />
                  <span>تسجيل خروج</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}