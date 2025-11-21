import React, { useState } from 'react';
import { Lock, Mail, LogIn, Loader2, AlertCircle, Crown, CheckCircle2, ArrowRight, KeyRound, Send, ArrowLeft } from 'lucide-react';

interface LoginProps {
  onLogin: (rememberMe: boolean) => void;
}

type LoginView = 'login' | 'forgot' | 'verify';

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [view, setView] = useState<LoginView>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState(''); // One-Time Password (Alternative Password)
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // --- Handlers ---

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const validEmail = 'admin@sytx.com';
      const validPassword = 'password123';

      if (email.toLowerCase().trim() === validEmail && password === validPassword) {
        onLogin(rememberMe);
      } else {
        setLoading(false);
        setError('بيانات الدخول غير صحيحة.');
      }
    }, 1000);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    // Basic Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        setLoading(false);
        setError('يرجى إدخال بريد إلكتروني صحيح.');
        return;
    }

    // Simulate sending email
    setTimeout(() => {
        setLoading(false);
        setSuccessMsg(`تم إرسال كلمة المرور البديلة إلى ${email}`);
        // For Demo purposes, we assume the code is 123456
        setView('verify');
    }, 1500);
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
        if (otp === '123456') {
            onLogin(true); // Log in immediately after verification
        } else {
            setLoading(false);
            setError('رمز التحقق (كلمة المرور البديلة) غير صحيح.');
        }
    }, 1000);
  };

  // --- UI Components ---

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-black font-sans">
      {/* Luxury Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-dark-900 via-black to-black"></div>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gold-600/20 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-dark-800 blur-[120px]"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-md p-6 animate-fade-in-up">
        <div className="bg-dark-800/80 backdrop-blur-xl border border-dark-700 shadow-2xl shadow-black rounded-3xl p-8 md:p-10 relative overflow-hidden">
           {/* Decorative Top Border */}
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent"></div>
           
           {/* Header Logo */}
          <div className="text-center mb-8">
            <div className="mx-auto w-14 h-14 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center shadow-lg shadow-gold-500/20 mb-4 rotate-3">
              <Crown className="w-7 h-7 text-black" />
            </div>
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-gold-300 to-gold-600 mb-1 tracking-tight">
              SYTX
            </h1>
            <p className="text-gray-500 text-[10px] font-bold tracking-[0.3em] uppercase">Inventory Management</p>
          </div>

          {/* VIEW 1: LOGIN */}
          {view === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-5 animate-fade-in">
                <div className="space-y-2">
                  <label className="text-gold-500 text-xs font-bold mr-1 block uppercase tracking-wider">البريد الإلكتروني</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-500 group-focus-within:text-gold-500 transition-colors" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-dark-900 border border-dark-700 text-gray-200 text-sm rounded-xl focus:ring-1 focus:ring-gold-500 outline-none block pr-12 pl-4 py-4 placeholder-gray-600 transition-all shadow-inner"
                      placeholder="admin@sytx.com"
                      dir="ltr"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-gold-500 text-xs font-bold mr-1 block uppercase tracking-wider">كلمة المرور</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-500 group-focus-within:text-gold-500 transition-colors" />
                    </div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-dark-900 border border-dark-700 text-gray-200 text-sm rounded-xl focus:ring-1 focus:ring-gold-500 outline-none block pr-12 pl-4 py-4 placeholder-gray-600 transition-all shadow-inner"
                      placeholder="••••••"
                      dir="ltr"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                    <label className="flex items-center gap-2 cursor-pointer group">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${rememberMe ? 'bg-gold-500 border-gold-500' : 'bg-dark-900 border-dark-600 group-hover:border-gold-500'}`}>
                            {rememberMe && <div className="w-2 h-2 bg-black rounded-sm"></div>}
                        </div>
                        <input type="checkbox" className="hidden" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                        <span className="text-xs text-gray-400 group-hover:text-gold-500 transition-colors">تذكرني</span>
                    </label>
                    <button 
                        type="button"
                        onClick={() => { setView('forgot'); setError(''); }}
                        className="text-xs text-gray-500 hover:text-gold-500 transition-colors"
                    >
                        نسيت كلمة المرور؟
                    </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gold-600 hover:bg-gold-500 text-black font-bold py-4 rounded-xl shadow-lg shadow-gold-500/10 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>تسجيل الدخول <LogIn className="w-5 h-5" /></>}
                </button>
              </form>
          )}

          {/* VIEW 2: FORGOT PASSWORD (EMAIL ONLY) */}
          {view === 'forgot' && (
              <form onSubmit={handleForgotSubmit} className="space-y-5 animate-fade-in">
                <div className="text-center mb-2">
                    <h3 className="text-gray-200 font-bold text-lg">استعادة الوصول</h3>
                    <p className="text-gray-500 text-xs mt-1">أدخل بريدك الإلكتروني لإرسال كلمة المرور البديلة</p>
                </div>

                <div className="space-y-2">
                  <label className="text-gold-500 text-xs font-bold mr-1 block uppercase tracking-wider">البريد الإلكتروني</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-500 group-focus-within:text-gold-500 transition-colors" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-dark-900 border border-dark-700 text-gray-200 text-sm rounded-xl focus:ring-1 focus:ring-gold-500 outline-none block pr-12 pl-4 py-4 placeholder-gray-600 transition-all shadow-inner"
                      placeholder="email@example.com"
                      dir="ltr"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-dark-700 hover:bg-dark-600 border border-dark-600 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 mt-4"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>إرسال الرمز <Send className="w-4 h-4" /></>}
                </button>
                
                <button 
                    type="button"
                    onClick={() => { setView('login'); setError(''); }}
                    className="w-full text-gray-500 hover:text-gold-500 text-xs py-2 flex items-center justify-center gap-1"
                >
                    <ArrowRight className="w-3 h-3" />
                    العودة لتسجيل الدخول
                </button>
              </form>
          )}

          {/* VIEW 3: VERIFY OTP */}
          {view === 'verify' && (
              <form onSubmit={handleVerifySubmit} className="space-y-5 animate-fade-in">
                <div className="text-center mb-2">
                    <h3 className="text-gold-500 font-bold text-lg">كلمة المرور البديلة</h3>
                    <p className="text-gray-500 text-xs mt-1">أدخل الرمز الذي تم إرساله إلى {email}</p>
                    <div className="inline-block mt-2 px-3 py-1 bg-gold-500/10 rounded text-[10px] text-gold-500 border border-gold-500/20">
                        رمز تجريبي: 123456
                    </div>
                </div>

                <div className="space-y-2">
                  <label className="text-gold-500 text-xs font-bold mr-1 block uppercase tracking-wider">رمز التحقق (OTP)</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <KeyRound className="h-5 w-5 text-gray-500 group-focus-within:text-gold-500 transition-colors" />
                    </div>
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="w-full bg-dark-900 border border-dark-700 text-gray-200 text-sm rounded-xl focus:ring-1 focus:ring-gold-500 outline-none block pr-12 pl-4 py-4 placeholder-gray-600 transition-all shadow-inner tracking-widest font-mono"
                      placeholder="123456"
                      dir="ltr"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gold-600 hover:bg-gold-500 text-black font-bold py-4 rounded-xl shadow-lg shadow-gold-500/10 transition-all flex items-center justify-center gap-2 mt-4"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>تأكيد ودخول <CheckCircle2 className="w-5 h-5" /></>}
                </button>

                <button 
                    type="button"
                    onClick={() => { setView('forgot'); setOtp(''); setError(''); }}
                    className="w-full text-gray-500 hover:text-gold-500 text-xs py-2 flex items-center justify-center gap-1"
                >
                    <ArrowRight className="w-3 h-3" />
                    تغيير البريد الإلكتروني
                </button>
              </form>
          )}

          {/* Messages Area */}
          <div className="mt-6 min-h-[3rem]">
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2 animate-pulse">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}
            {successMsg && (
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2 animate-fade-in">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {successMsg}
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-8 text-center">
             <div className="inline-block px-4 py-1.5 rounded-full bg-dark-800/50 border border-dark-700/50 backdrop-blur-sm">
                <p className="text-[10px] text-gray-600 font-mono">
                  DEMO: <span className="text-gray-400">admin@sytx.com</span> • <span className="text-gray-400">password123</span>
                </p>
             </div>
        </div>
      </div>
    </div>
  );
};