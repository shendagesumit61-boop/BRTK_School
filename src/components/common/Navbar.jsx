import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { ROLES, ROLE_LABELS } from '../../constants/roles';
import { isFirebaseLive } from '../../firebase/config';
import { 
  Bell, 
  Menu, 
  Database, 
  LogOut, 
  ChevronDown, 
  School,
  Sparkles 
} from 'lucide-react';
import { FirebaseModal } from './FirebaseModal';

export const Navbar = ({ onToggleSidebar, sidebarOpen }) => {
  const { currentUser, role, switchRole, logout } = useAuth();
  const { schoolInfo, notices } = useSchool();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showFirebaseModal, setShowFirebaseModal] = useState(false);
  const [showNoticesDropdown, setShowNoticesDropdown] = useState(false);

  return (
    <>
      <header className="no-print h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/70 sticky top-0 z-30 px-2 sm:px-6 flex items-center justify-between gap-2 shadow-sm shadow-slate-200/40">
        {/* Left: Mobile Toggle & School Branding */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            onClick={onToggleSidebar}
            type="button"
            aria-label={sidebarOpen ? 'नेव्हिगेशन मेनू बंद करा' : 'नेव्हिगेशन मेनू उघडा'}
            aria-expanded={sidebarOpen}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 lg:hidden transition"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex min-w-0 items-center gap-2.5">
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl sm:rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-base sm:text-lg shadow-sm shadow-indigo-300">
              🏫
            </div>
            <div className="min-w-0">
              <h1 className="max-w-[24vw] truncate text-xs sm:max-w-none sm:text-sm font-black text-slate-900 leading-tight">
                {schoolInfo?.name || "आदर्श माध्यमिक विद्यालय"}
              </h1>
              <div className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-[11px] text-slate-500">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="hidden sm:inline">इयत्ता ५ वी ते १० वी</span>
                <span>•</span>
                <span className="text-indigo-600 font-semibold">{schoolInfo?.academicYear || "२०२६-२७"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Role Switcher, Firebase, Notices, Profile */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          {/* Quick Role Switcher Pill */}
          <div className="relative">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              type="button"
              aria-expanded={showRoleMenu}
              aria-haspopup="menu"
              aria-controls="role-switch-menu"
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[10px] sm:text-xs font-semibold text-slate-700 transition"
              title="भूमिका बदला (Switch Persona)"
            >
              <span className={`w-2 h-2 rounded-full ${
                role === ROLES.PRINCIPAL ? 'bg-rose-500' : 'bg-indigo-600'
              }`} />
              <span className="sm:hidden">{role === ROLES.PRINCIPAL ? 'मुख्य' : 'शिक्षक'}</span>
              <span className="hidden sm:inline">{ROLE_LABELS[role]}</span>
              <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-slate-400" />
            </button>

            {showRoleMenu && (
              <div 
                id="role-switch-menu"
                className="absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-slate-200 shadow-xl py-2 z-50 text-xs"
                role="menu"
                onMouseLeave={() => setShowRoleMenu(false)}
              >
                <div role="presentation" className="px-3 py-1.5 font-bold text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-100">
                  सक्रीय लॉगिन भूमिका (Switch Role)
                </div>
                <button
                  role="menuitem"
                  onClick={() => {
                    switchRole(ROLES.PRINCIPAL);
                    setShowRoleMenu(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 flex items-center justify-between hover:bg-slate-50 transition ${
                    role === ROLES.PRINCIPAL ? 'font-bold text-rose-700 bg-rose-50/50' : 'text-slate-700'
                  }`}
                >
                  <span>मुख्याध्यापक (Principal)</span>
                  {role === ROLES.PRINCIPAL && <span className="text-[10px] bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded font-bold">Active</span>}
                </button>
                <button
                  role="menuitem"
                  onClick={() => {
                    switchRole(ROLES.TEACHER);
                    setShowRoleMenu(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 flex items-center justify-between hover:bg-slate-50 transition ${
                    role === ROLES.TEACHER ? 'font-bold text-indigo-700 bg-indigo-50/50' : 'text-slate-700'
                  }`}
                >
                  <span>शिक्षक (Teacher)</span>
                  {role === ROLES.TEACHER && <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-bold">Active</span>}
                </button>
              </div>
            )}
          </div>

          {/* Firebase Connector Status Button */}
          <button
            onClick={() => setShowFirebaseModal(true)}
            className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition ${
              isFirebaseLive 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
            }`}
            title="Firebase सेटिंग्ज"
          >
            <Database className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isFirebaseLive ? 'Firebase Live' : 'Firebase Sync'}</span>
          </button>

          {/* Notices Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNoticesDropdown(!showNoticesDropdown)}
              type="button"
              aria-label="सूचना पहा"
              aria-expanded={showNoticesDropdown}
              aria-controls="school-notices-panel"
              className="relative p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition"
              title="सूचना फलक"
            >
              <Bell className="w-5 h-5" />
              {notices.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
              )}
            </button>

            {showNoticesDropdown && (
              <div 
                id="school-notices-panel"
                className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-3 z-50 text-xs"
                role="region"
                aria-label="शालेय सूचना"
                onMouseLeave={() => setShowNoticesDropdown(false)}
              >
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 font-bold text-slate-900">
                  <span>शालेय सूचना ({notices.length})</span>
                </div>
                <div className="space-y-2 max-h-56 overflow-y-auto">
                  {notices.slice(0, 3).map((n) => (
                    <div key={n.id} className="p-2 rounded-xl bg-slate-50 border border-slate-100 text-left">
                      <div className="flex items-center justify-between text-[10px] text-slate-400 mb-0.5">
                        <span className="font-bold text-indigo-600">{n.category}</span>
                        <span>{n.date}</span>
                      </div>
                      <p className="font-semibold text-slate-800 leading-snug">{n.title}</p>
                    </div>
                  ))}
                  {notices.length === 0 && (
                    <p className="py-4 text-center text-slate-500">सध्या कोणतीही सूचना नाही.</p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile & Sign Out */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
            <img
              src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
              alt={currentUser?.name}
              className="hidden sm:block w-8 h-8 rounded-xl object-cover ring-2 ring-slate-100"
            />
            <div className="hidden md:block text-left text-xs leading-tight">
              <div className="font-bold text-slate-900">{currentUser?.name}</div>
              <div className="text-[11px] text-slate-500 capitalize">{currentUser?.role === 'principal' ? 'मुख्याध्यापक' : 'शिक्षक'}</div>
            </div>
            <button
              onClick={logout}
              type="button"
              aria-label="बाहेर पडा"
              title="बाहेर पडा (Sign Out)"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition ml-1"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Firebase Config Modal */}
      <FirebaseModal
        isOpen={showFirebaseModal}
        onClose={() => setShowFirebaseModal(false)}
      />
    </>
  );
};

