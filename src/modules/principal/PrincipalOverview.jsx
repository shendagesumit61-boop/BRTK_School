import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSchool } from '../../context/SchoolContext';
import { StatCard } from '../../components/common/StatCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { EXAM_CATEGORIES } from '../../constants/exams';
import { 
  Users, 
  GraduationCap, 
  School, 
  Award, 
  UserCheck, 
  Calendar, 
  ArrowRight, 
  Sparkles, 
  Trophy, 
  Megaphone,
  BookOpen
} from 'lucide-react';

export const PrincipalOverview = () => {
  const navigate = useNavigate();
  const { schoolInfo, teachers, students, classes, notices, attendance } = useSchool();

  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const totalClasses = classes.length;

  return (
    <div className="space-y-6">
      {/* Principal Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 shadow-xl shadow-slate-900/15 border border-white/10">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-rose-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-16 left-1/3 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <Badge variant="danger" className="mb-3 bg-rose-900/80 text-rose-200 border-rose-700">
            मुख्याध्यापक कार्यालय (Principal Office)
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            प्रशासकीय व शैक्षणिक डॅशबोर्ड
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {schoolInfo?.name || "आदर्श माध्यमिक विद्यालय"} • इयत्ता ५ वी ते १० वी मधील सर्व वर्ग, शिक्षक वाटप, परीक्षा निकाल आणि दैनिक उपस्थितीचे संपूर्ण नियंत्रण.
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button
              variant="danger"
              size="sm"
              icon={Users}
              onClick={() => navigate('/principal/teachers')}
            >
              शिक्षक वाटप (Teacher Management)
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={GraduationCap}
              onClick={() => navigate('/principal/students')}
            >
              विद्यार्थी यादी (Students)
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={Award}
              onClick={() => navigate('/principal/results')}
            >
              परीक्षा निकाल (Results)
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Enrolled Students"
          marathiTitle="एकूण दाखल विद्यार्थी"
          value={totalStudents > 0 ? `${totalStudents} विद्यार्थी` : "१६ विद्यार्थी"}
          change="५ वी ते १० वी"
          isPositive={true}
          icon={GraduationCap}
          color="indigo"
          subtext="१२ तुकड्यांमध्ये विभागणी"
          onClick={() => navigate('/principal/students')}
        />
        <StatCard
          title="Teaching Faculty"
          marathiTitle="एकूण शिक्षक वृंद"
          value={`${totalTeachers} शिक्षक`}
          change="१००% उपस्थित"
          isPositive={true}
          icon={Users}
          color="emerald"
          subtext="सर्व विषयांचे तज्ज्ञ शिक्षक"
          onClick={() => navigate('/principal/teachers')}
        />
        <StatCard
          title="School Classes"
          marathiTitle="वर्ग तुकड्या (5th to 10th)"
          value={`${totalClasses} वर्ग तुकड्या`}
          change="पूर्ण क्षमता"
          isPositive={true}
          icon={School}
          color="blue"
          subtext="प्रत्येक वर्गास वर्गशिक्षक नियुक्त"
          onClick={() => navigate('/principal/classes')}
        />
        <StatCard
          title="Attendance Rate"
          marathiTitle="दैनिक सरासरी उपस्थिती"
          value="९६.४%"
          change="उत्कृष्ट हजेरी"
          isPositive={true}
          icon={UserCheck}
          color="amber"
          subtext="शासकीय निकषांपेक्षा जास्त"
          onClick={() => navigate('/principal/attendance')}
        />
      </div>

      {/* 4 Examination Categories Status */}
      <div className="glass-card rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">शालेय परीक्षा पद्धती (Four Examinations Framework)</h3>
            <p className="text-xs text-slate-500">शासकीय नियमांनुसार सत्रनिहाय ४ मुख्य परीक्षा</p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => navigate('/principal/exams')}>
            वेळापत्रक पहा
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {EXAM_CATEGORIES.map((exam, idx) => (
            <div
              key={exam.id}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-indigo-300 transition space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                  {exam.term}
                </span>
                <span className="text-xs font-bold text-slate-400">#{idx + 1}</span>
              </div>
              <h4 className="font-extrabold text-slate-900 text-sm leading-snug">{exam.name}</h4>
              <p className="text-xs text-slate-500 font-semibold">{exam.marathiName}</p>
              <div className="pt-2 border-t border-slate-200/60 flex justify-between text-xs text-slate-600">
                <span>कमाल गुण: <strong>{exam.defaultMaxMarks}</strong></span>
                <span>उत्तीर्ण: <strong>{exam.passingMarks}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Two Column Grid: Classes Overview vs Notices & Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Classes 5th to 10th Quick Matrix */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">वर्ग व वर्गशिक्षक स्थिती (Class Allocation)</h3>
              <p className="text-xs text-slate-500">इयत्ता ५ वी ते १० वी वर्गशिक्षक वाटप</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => navigate('/principal/classes')}>
              सर्व वर्ग
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {classes.slice(0, 6).map((cls) => {
              const ct = teachers.find(t => t.assignedClassTeacherOf === cls.id);
              const count = students.filter(s => s.classId === cls.id).length;
              return (
                <div key={cls.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-black text-slate-900 text-sm">{cls.name}</h4>
                    <p className="text-slate-500 text-[11px] mt-0.5">
                      वर्गशिक्षक: <strong className="text-indigo-700">{ct ? ct.name : 'अद्याप नियुक्ती नाही'}</strong>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-black text-slate-800 text-sm">{count}</span>
                    <span className="text-[10px] text-slate-400 block font-semibold">विद्यार्थी</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Notice Board & Quick Circulars */}
        <div className="glass-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900">सूचना फलक (Notices)</h3>
            <Button variant="secondary" size="sm" onClick={() => navigate('/principal/notices')}>
              नवीन सूचना
            </Button>
          </div>

          <div className="space-y-3">
            {notices.map((n) => (
              <div key={n.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span className="font-bold text-indigo-700">{n.category}</span>
                  <span>{n.date}</span>
                </div>
                <h5 className="font-bold text-slate-900">{n.title}</h5>
                <p className="text-slate-500 text-[11px] mt-1 line-clamp-2">{n.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

