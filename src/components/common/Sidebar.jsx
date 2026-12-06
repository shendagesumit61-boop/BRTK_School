import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../constants/roles';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  GraduationCap,
  BookOpen,
  School,
  Award,
  Sparkles,
  Trophy,
  Megaphone,
  BarChart3,
  Calendar,
  CheckSquare,
  UserSquare2,
  X,
  FileText
} from 'lucide-react';

export const Sidebar = ({ isOpen, onClose }) => {
  const { role, isPrincipal, isTeacher } = useAuth();

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const principalNav = [
    {
      category: "मुख्य डॅशबोर्ड",
      items: [
        { name: "डॅशबोर्ड सारांश (Overview)", path: "/principal", icon: LayoutDashboard }
      ]
    },
    {
      category: "प्रशासकीय व्यवस्थापन",
      items: [
        { name: "शिक्षक व्यवस्थापन (Teachers)", path: "/principal/teachers", icon: Users },
        { name: "विद्यार्थी नोंदणी (Students)", path: "/principal/students", icon: GraduationCap },
        { name: "वर्ग व्यवस्थापन (५ वी ते १० वी)", path: "/principal/classes", icon: School },
        { name: "विषय व्यवस्थापन (Subjects)", path: "/principal/subjects", icon: BookOpen }
      ]
    },
    {
      category: "हजेरी व परीक्षा",
      items: [
        { name: "शालेय हजेरी अहवाल (Attendance)", path: "/principal/attendance", icon: UserCheck },
        { name: "परीक्षा व्यवस्थापन (४ परीक्षा)", path: "/principal/exams", icon: Award },
        { name: "गुणपत्रिका व निकाल (Results)", path: "/principal/results", icon: FileText }
      ]
    },
    {
      category: "उपक्रम व अहवाल",
      items: [
        { name: "सांस्कृतिक कार्यक्रम (Cultural)", path: "/principal/cultural", icon: Sparkles },
        { name: "क्रीडा विभाग (Sports)", path: "/principal/sports", icon: Trophy },
        { name: "शालेय सूचना फलक (Notices)", path: "/principal/notices", icon: Megaphone },
        { name: "अहवाल व विश्लेषण (Reports)", path: "/principal/reports", icon: BarChart3 }
      ]
    }
  ];

  const teacherNav = [
    {
      category: "शिक्षक पोर्टल",
      items: [
        { name: "माझे प्रोफाईल व सारांश", path: "/teacher", icon: LayoutDashboard },
        { name: "माझे नेमलेले वर्ग व विषय", path: "/teacher/classes", icon: School },
        { name: "माझे विद्यार्थी (Students)", path: "/teacher/students", icon: GraduationCap }
      ]
    },
    {
      category: "वर्ग हजेरी (Class Teacher)",
      items: [
        { name: "दैनिक हजेरी (Daily Roll Call)", path: "/teacher/daily-attendance", icon: CheckSquare },
        { name: "मासिक हजेरी अहवाल (Monthly)", path: "/teacher/monthly-attendance", icon: Calendar },
        { name: "हजेरी इतिहास (History)", path: "/teacher/attendance-history", icon: UserCheck }
      ]
    },
    {
      category: "मूल्यमापन व निकाल",
      items: [
        { name: "परीक्षेचे गुण भरणे (Marks Entry)", path: "/teacher/marks-entry", icon: Award },
        { name: "विद्यार्थी निकाल व गुणपत्रिका", path: "/teacher/results", icon: FileText }
      ]
    },
    {
      category: "शालेय उपक्रम",
      items: [
        { name: "सांस्कृतिक उपक्रम (Cultural)", path: "/teacher/cultural", icon: Sparkles },
        { name: "क्रीडा स्पर्धा (Sports)", path: "/teacher/sports", icon: Trophy },
        { name: "शालेय सूचना (Notice Board)", path: "/teacher/notices", icon: Megaphone }
      ]
    }
  ];

  const navSections = isPrincipal ? principalNav : teacherNav;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-950/60 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        aria-label={isPrincipal ? 'मुख्याध्यापक नेव्हिगेशन' : 'शिक्षक नेव्हिगेशन'}
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 text-slate-300 flex flex-col transition-transform duration-300 ease-in-out border-r border-white/10 shadow-2xl ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
      >
        {/* Branding Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-indigo-600 text-white flex items-center justify-center font-bold text-base shadow-sm">
              🏫
            </div>
            <div>
              <span className="text-sm font-extrabold text-white tracking-wide block leading-tight">
                SmartSchool <span className="text-indigo-400 font-normal">ERP</span>
              </span>
              <span className="text-[10px] text-slate-400 font-medium">
                {isPrincipal ? 'मुख्याध्यापक पॅनेल' : 'शिक्षक पॅनेल'}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            type="button"
            aria-label="नेव्हिगेशन मेनू बंद करा"
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Categories and Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {navSections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-1">
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {section.category}
              </p>
              <div className="space-y-0.5 mt-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/principal' || item.path === '/teacher'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `group flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${isActive
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/30 translate-x-0.5'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white hover:translate-x-0.5'
                        }`
                      }
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 flex-shrink-0 transition group-hover:scale-105" />
                        <span className="truncate">{item.name}</span>
                      </div>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/50">
          <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 animate-pulse"></div>
            <div className="text-[11px] leading-tight">
              <span className="block text-slate-200 font-bold">शालेय सत्र २०२६-२७</span>
              <span className="text-slate-400 text-[10px]">इयत्ता ५ वी ते १० वी सक्रीय</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

