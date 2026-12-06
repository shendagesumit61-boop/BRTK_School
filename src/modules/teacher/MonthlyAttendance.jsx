import React, { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { SCHOOL_CLASSES } from '../../constants/classes';
import { CalendarDays, ChevronLeft, ChevronRight, Printer } from 'lucide-react';

const MONTHS = ['जानेवारी','फेब्रुवारी','मार्च','एप्रिल','मे','जून','जुलै','ऑगस्ट','सप्टेंबर','ऑक्टोबर','नोव्हेंबर','डिसेंबर'];
const DAYS_MR = ['रवि','सोम','मंगळ','बुध','गुरु','शुक्र','शनि'];

const normalizeStatus = (st) => {
  if (!st) return null;
  const low = st.toLowerCase();
  if (low === 'absent') return 'Absent';
  if (low === 'leave' || low === 'late') return 'Leave';
  return 'Present';
};

export const MonthlyAttendance = () => {
  const { currentUser } = useAuth();
  const { students, attendance, classes } = useSchool();

  const classList = classes.length > 0 ? classes : SCHOOL_CLASSES;
  const classId = currentUser?.assignedClassTeacherOf || null;
  const cls = classList.find(c => c.id === classId);

  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const classStudents = useMemo(() => (
    students
      .filter(s => s.classId === classId)
      .sort((a, b) => (a.rollNo || 0) - (b.rollNo || 0))
  ), [students, classId]);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;

  const attMap = useMemo(() => {
    const map = {};
    attendance
      .filter(a => a.classId === classId && a.date?.startsWith(monthPrefix))
      .forEach(a => {
        if (!map[a.studentId]) map[a.studentId] = {};
        const day = parseInt(a.date.split('-')[2], 10);
        map[a.studentId][day] = normalizeStatus(a.status);
      });
    return map;
  }, [attendance, classId, monthPrefix]);

  const prevMonth = () => {
    if (month === 0) { setYear(y => y - 1); setMonth(11); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setYear(y => y + 1); setMonth(0); }
    else setMonth(m => m + 1);
  };

  const statusColor = { Present: 'bg-emerald-500', Absent: 'bg-rose-500', Leave: 'bg-amber-400' };
  const statusText = { Present: 'P', Absent: 'A', Leave: 'L' };

  const getPercent = (studentId) => {
    const records = attMap[studentId] || {};
    const total = Object.keys(records).length;
    if (!total) return null;
    const present = Object.values(records).filter(v => v === 'Present').length;
    return Math.round((present / total) * 100);
  };

  if (!classId) {
    return (
      <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-16 text-center">
        <CalendarDays className="mx-auto text-slate-300 mb-3" size={56} />
        <p className="text-slate-500 font-semibold text-sm">आपण कोणत्याही वर्गाचे वर्गशिक्षक म्हणून नियुक्त नाही</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-lg flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black mb-1">मासिक हजेरी अहवाल (Monthly Attendance)</h1>
          <p className="text-blue-100 text-xs sm:text-sm">{cls?.name} — {MONTHS[month]} {year}</p>
        </div>
        <button
          onClick={() => window.print()}
          className="no-print flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white px-4 py-2 rounded-xl text-xs font-bold transition"
        >
          <Printer size={15} /> अहवाल प्रिंट करा
        </button>
      </div>

      {/* Month Selector */}
      <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 p-4 flex items-center justify-between">
        <button onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
          <ChevronLeft size={20} />
        </button>
        <h2 className="font-black text-slate-900 text-base sm:text-lg">{MONTHS[month]} {year}</h2>
        <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Legend */}
      <div className="flex gap-4 flex-wrap">
        {[
          ['Present', 'P', 'हजर (Present)', 'bg-emerald-500'],
          ['Absent', 'A', 'गैरहजर (Absent)', 'bg-rose-500'],
          ['Leave', 'L', 'रजा (Leave)', 'bg-amber-400'],
        ].map(([k, s, l, c]) => (
          <div key={k} className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <div className={`${c} text-white w-6 h-6 rounded flex items-center justify-center text-xs font-bold`}>{s}</div>
            <span>{l}</span>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 overflow-x-auto">
        <table className="text-xs min-w-max w-full">
          <thead>
            <tr className="bg-slate-50">
              <th className="sticky left-0 bg-slate-50 px-4 py-3 text-left text-slate-700 font-bold min-w-44 z-10">विद्यार्थी</th>
              {Array.from({ length: daysInMonth }, (_, i) => {
                const d = new Date(year, month, i + 1);
                const isSun = d.getDay() === 0;
                return (
                  <th key={i} className={`px-1 py-2 text-center font-bold w-8 ${isSun ? 'text-rose-400' : 'text-slate-600'}`}>
                    <div>{i + 1}</div>
                    <div className="text-slate-400 font-normal text-[10px]">{DAYS_MR[d.getDay()].slice(0, 2)}</div>
                  </th>
                );
              })}
              <th className="px-3 py-3 text-center text-emerald-700 font-bold">P</th>
              <th className="px-3 py-3 text-center text-rose-700 font-bold">A</th>
              <th className="px-3 py-3 text-center text-amber-700 font-bold">L</th>
              <th className="px-3 py-3 text-center text-slate-700 font-bold">%</th>
            </tr>
          </thead>
          <tbody>
            {classStudents.map(s => {
              const sMap = attMap[s.id] || {};
              const p = Object.values(sMap).filter(v => v === 'Present').length;
              const a = Object.values(sMap).filter(v => v === 'Absent').length;
              const l = Object.values(sMap).filter(v => v === 'Leave').length;
              const pct = getPercent(s.id);
              return (
                <tr key={s.id} className="border-t border-slate-100 hover:bg-indigo-50/20">
                  <td className="sticky left-0 bg-white px-4 py-2.5 font-bold text-slate-800 z-10">
                    <span className="font-mono text-slate-400 mr-1.5">{s.rollNo}.</span>{s.name}
                  </td>
                  {Array.from({ length: daysInMonth }, (_, i) => {
                    const day = i + 1;
                    const st = sMap[day];
                    return (
                      <td key={i} className="px-1 py-2 text-center">
                        {st ? (
                          <div className={`${statusColor[st]} text-white w-6 h-6 rounded mx-auto flex items-center justify-center font-bold text-[11px]`}>
                            {statusText[st]}
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded mx-auto bg-slate-100" />
                        )}
                      </td>
                    );
                  })}
                  <td className="px-3 py-2 text-center font-bold text-emerald-600">{p}</td>
                  <td className="px-3 py-2 text-center font-bold text-rose-600">{a}</td>
                  <td className="px-3 py-2 text-center font-bold text-amber-600">{l}</td>
                  <td className="px-3 py-2 text-center">
                    {pct !== null ? (
                      <span className={`font-bold text-[11px] px-2 py-0.5 rounded-lg ${pct >= 75 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                        {pct}%
                      </span>
                    ) : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MonthlyAttendance;
