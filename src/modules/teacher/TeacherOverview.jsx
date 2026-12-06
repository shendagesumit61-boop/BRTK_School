import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { StatCard } from '../../components/common/StatCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { 
  UserSquare2, 
  School, 
  BookOpen, 
  CheckSquare, 
  Award, 
  Calendar, 
  Users, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const TeacherOverview = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { classes, subjects, students, notices } = useSchool();

  const myClassTeacherOf = currentUser?.assignedClassTeacherOf;
  const myAssignedClassObj = classes.find(c => c.id === myClassTeacherOf);
  const myClasses = classes.filter(c => (currentUser?.assignedClasses || []).includes(c.id));
  const mySubjects = subjects.filter(s => (currentUser?.assignedSubjects || []).includes(s.id));
  const myClassStudents = students.filter(s => s.classId === myClassTeacherOf);

  return (
    <div className="space-y-6">
      {/* Teacher Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-violet-950 text-white p-6 sm:p-8 shadow-xl shadow-indigo-950/20 border border-white/10">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-indigo-500/25 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-16 left-1/3 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <Badge variant="primary" className="mb-3 bg-indigo-900/80 text-indigo-200 border-indigo-700">
            शिक्षक पोर्टल (Faculty Dashboard)
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            स्वागत आहे, {currentUser?.name || "श्री. संजय शिंदे"}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
            शैक्षणिक पात्रता: <strong>{currentUser?.qualification || 'M.Sc., B.Ed.'}</strong> • {myAssignedClassObj ? `अधिकृत वर्गशिक्षक: ${myAssignedClassObj.name}` : 'विषय शिक्षक'}. आपल्या वर्गाची दैनिक हजेरी व विषयाचे गुण नोंदवा.
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {myAssignedClassObj && (
              <Button
                variant="primary"
                size="sm"
                icon={CheckSquare}
                onClick={() => navigate('/teacher/daily-attendance')}
              >
                दैनिक हजेरी नोंदवा (Daily Roll Call)
              </Button>
            )}
            <Button
              variant="secondary"
              size="sm"
              icon={Award}
              onClick={() => navigate('/teacher/marks-entry')}
            >
              परीक्षेचे गुण भरणे (Enter Marks)
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={School}
              onClick={() => navigate('/teacher/classes')}
            >
              माझे वर्ग व विषय
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Assigned Homeroom"
          marathiTitle="वर्गशिक्षक वर्ग"
          value={myAssignedClassObj ? myAssignedClassObj.name : "नेमणूक नाही"}
          change={myAssignedClassObj ? `${myClassStudents.length} विद्यार्थी` : "केवळ विषय शिक्षक"}
          isPositive={!!myAssignedClassObj}
          icon={School}
          color="indigo"
          subtext="हजेरी व विद्यार्थी नियंत्रण"
        />
        <StatCard
          title="Teaching Classes"
          marathiTitle="शिकवण्याचे वर्ग"
          value={`${myClasses.length} वर्ग तुकड्या`}
          change="नियमित वेळापत्रक"
          isPositive={true}
          icon={Users}
          color="blue"
          subtext={myClasses.map(c => c.code).join(', ') || 'वर्ग वाटप नाही'}
        />
        <StatCard
          title="Assigned Subjects"
          marathiTitle="शिकवण्याचे विषय"
          value={`${mySubjects.length} विषय`}
          change="अधिकृत अभ्यासक्रम"
          isPositive={true}
          icon={BookOpen}
          color="emerald"
          subtext={mySubjects.map(s => s.name.split(' ')[0]).join(', ') || 'विषय वाटप नाही'}
        />
        <StatCard
          title="Examination Duty"
          marathiTitle="परीक्षा मूल्यमापन"
          value="४ परीक्षा"
          change="गुण भरणी उपलब्ध"
          isPositive={true}
          icon={Award}
          color="amber"
          subtext="घटक चाचणी व सत्र परीक्षा"
        />
      </div>

      {/* Two Column Grid: Assigned Classes vs Notices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Assigned Classes and Subjects Cards */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">माझे अधिकृत वर्ग व विषय (My Assignments)</h3>
              <p className="text-xs text-slate-500">आपणास नेमून दिलेले वर्ग व विषयांची माहिती</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => navigate('/teacher/classes')}>
              तपशील पहा
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {myClasses.map(cls => (
              <div key={cls.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
                      {cls.code}
                    </span>
                    <h4 className="font-black text-slate-900 text-sm mt-1">{cls.name}</h4>
                    <p className="text-xs text-slate-400">{cls.room}</p>
                  </div>
                  {cls.id === myClassTeacherOf && (
                    <Badge variant="danger">वर्गशिक्षक</Badge>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-200/60 flex justify-between text-xs">
                  <span className="text-slate-500">माझे विषय:</span>
                  <span className="font-bold text-indigo-700">
                    {mySubjects.map(s => s.name.split(' ')[0]).join(', ') || 'सर्व विषय'}
                  </span>
                </div>

                <div className="flex gap-2 pt-1">
                  {cls.id === myClassTeacherOf && (
                    <Button
                      size="sm"
                      variant="primary"
                      className="w-full text-xs"
                      onClick={() => navigate('/teacher/daily-attendance')}
                    >
                      हजेरी नोंदवा
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="secondary"
                    className="w-full text-xs"
                    onClick={() => navigate('/teacher/marks-entry')}
                  >
                    गुण भरा
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notices */}
        <div className="glass-card rounded-3xl p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
            शालेय सूचना फलक
          </h3>

          <div className="space-y-3">
            {notices.slice(0, 3).map(n => (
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

