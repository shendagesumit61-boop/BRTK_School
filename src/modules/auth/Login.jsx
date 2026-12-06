import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROLES, ROLE_LABELS } from '../../constants/roles';
import { useSchool } from '../../context/SchoolContext';
import { 
  School, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck, 
  GraduationCap, 
  UserCheck 
} from 'lucide-react';
import { Button } from '../../components/common/Button';

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { schoolInfo, showNotification } = useSchool();

  // Tab: 'principal' | 'teacher'
  const [activeTab, setActiveTab] = useState(ROLES.PRINCIPAL);
  const [email, setEmail] = useState('principal@smartschool.edu');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleTabChange = (role) => {
    setActiveTab(role);
    setErrorMessage('');
    if (role === ROLES.PRINCIPAL) {
      setEmail('principal@smartschool.edu');
      setPassword('password123');
    } else {
      setEmail('sanjay.shinde@smartschool.edu');
      setPassword('password123');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    if (!email || !password) {
      setErrorMessage('कृपया ईमेल आणि पासवर्ड टाका. (Enter email and password)');
      return;
    }

    setLoading(true);
    try {
      const user = await login(email, password, activeTab);
      showNotification(`स्वागत आहे, ${user.name}!`);
      if (user.role === ROLES.PRINCIPAL) {
        navigate('/principal');
      } else {
        navigate('/teacher');
      }
    } catch (err) {
      setErrorMessage(err.message || 'लॉगिन अयशस्वी झाले. कृपया तपशील तपासा.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Glassmorphism Background Glow */}
      <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] bg-indigo-500/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute -bottom-24 -right-24 w-[28rem] h-[28rem] bg-rose-500/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] bg-violet-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10 text-center animate-fade-in-up">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-tr from-indigo-500 to-violet-600 text-white shadow-2xl shadow-indigo-500/40 mb-4 text-3xl ring-4 ring-white/10 animate-float-slow">
          🏫
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          {schoolInfo?.name || "आदर्श माध्यमिक विद्यालय"}
        </h2>
        <p className="mt-1.5 text-xs text-indigo-200/80">
          इयत्ता ५ वी ते १० वी • स्मार्ट शालेय व्यवस्थापन प्रणाली (School ERP)
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md z-10 animate-scale-in">
        <div className="bg-white/95 backdrop-blur-xl py-8 px-6 shadow-2xl shadow-black/30 rounded-3xl sm:px-10 border border-white/60">
          
          {/* Role Selection Tabs (Only 2 Roles: Principal & Teacher) */}
          <div className="grid grid-cols-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 mb-6 text-xs font-bold">
            <button
              type="button"
              onClick={() => handleTabChange(ROLES.PRINCIPAL)}
              className={`py-2.5 rounded-xl transition flex items-center justify-center gap-2 ${
                activeTab === ROLES.PRINCIPAL
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>मुख्याध्यापक (Principal)</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabChange(ROLES.TEACHER)}
              className={`py-2.5 rounded-xl transition flex items-center justify-center gap-2 ${
                activeTab === ROLES.TEACHER
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>शिक्षक (Teacher)</span>
            </button>
          </div>

          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold leading-relaxed">
              {errorMessage}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                ईमेल आयडी (Institutional Email)
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="name@smartschool.edu"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                पासवर्ड (Password)
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant={activeTab === ROLES.PRINCIPAL ? 'danger' : 'primary'}
              className="w-full py-2.5 text-xs font-bold rounded-xl mt-2"
              loading={loading}
              icon={ArrowRight}
            >
              {activeTab === ROLES.PRINCIPAL ? 'मुख्याध्यापक म्हणून लॉगिन करा' : 'शिक्षक म्हणून लॉगिन करा'}
            </Button>
          </form>

          {/* Quick 1-Click Demo Buttons */}
          <div className="mt-6 pt-4 border-t border-slate-100">
            <p className="text-center text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              द्रुत चाचणी डेमो (Quick 1-Click Fill)
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setActiveTab(ROLES.PRINCIPAL);
                  setEmail('principal@smartschool.edu');
                  setPassword('password123');
                }}
                className="p-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 font-bold hover:bg-rose-100 transition text-center"
              >
                👑 Principal Demo
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab(ROLES.TEACHER);
                  setEmail('sanjay.shinde@smartschool.edu');
                  setPassword('password123');
                }}
                className="p-2 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700 font-bold hover:bg-indigo-100 transition text-center"
              >
                👨‍🏫 Teacher Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

