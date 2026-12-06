import React, { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { SCHOOL_CLASSES } from '../../constants/classes';
import { Badge } from '../../components/common/Badge';
import { History, Search, UserCheck } from 'lucide-react';

const normalizeStatus = (st) => {
  if (!st) return 'Present';
  const low = st.toLowerCase();
  if (low === 'absent') return 'Absent';
  if (low === 'leave' || low === 'late') return 'Leave';
  return 'Present';
};

export const AttendanceHistory = () => {
  const { currentUser } = useAuth();
  const { students, attendance, classes } = useSchool();

  const classList = classes.length > 0 ? classes : SCHOOL_CLASSES;
  const classId = currentUser?.assignedClassTeacherOf || null;
  const cls = classList.find(c => c.id === classId);

  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [search, setSearch] = useState('');

  const classStudents = useMemo(() => (
    students
      .filter(s => s.classId === classId)
      .sort((a, b) => (a.rollNo || 0) - (b.rollNo || 0))
  ), [students, classId]);

  const studentSummaries = useMemo(() => {
    return classStudents
      .filter(s => !search || s.name?.toLowerCase().includes(search.toLowerCase()))
      .map(s => {
        const logs = attendance
          .filter(a => a.studentId === s.id && a.classId === classId)
          .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
        const present = logs.filter(l => normalizeStatus(l.status) === 'Present').length;
        const absent = logs.filter(l => normalizeStatus(l.status) === 'Absent').length;
        const leave = logs.filter(l => normalizeStatus(l.status) === 'Leave').length;
        const total = logs.length;
        const percentage = total > 0 ? Math.round((present / total) * 100) : 0;
        return { student: s, logs, present, absent, leave, total, percentage };
      });
  }, [classStudents, attendance, classId, search]);

  const selectedLogs = useMemo(() => {
    if (!selectedStudentId) return [];
    const found = studentSummaries.find(item => item.student.id === selectedStudentId);
    return found ? found.logs : [];
  }, [selectedStudentId, studentSummaries]);

  if (!classId) {
    return (
      <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-16 text-center">
        <History className="mx-auto text-slate-300 mb-3" size={56} />
        <p className="text-slate-600 font-bold text-sm">हजेरी इतिहास पाहण्यासाठी वर्गशिक्षक पद आवश्यक आहे.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-700 to-slate-900 rounded-3xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-black mb-1">विद्यार्थी हजेरी इतिहास (Attendance History)</h1>
        <p className="text-indigo-200 text-xs sm:text-sm">{cls?.name} — विद्यार्थीनिहाय एकूण उपस्थिती व टक्केवारी</p>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 p-4 flex flex-wrap gap-3 items-center justify-between">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex-1 min-w-52">
          <Search size={16} className="text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="विद्यार्थ्याचे नाव शोधा..."
            className="bg-transparent outline-none text-xs font-medium flex-1"
          />
        </div>
        <select
          value={selectedStudentId}
          onChange={e => setSelectedStudentId(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 outline-none"
        >
          <option value="">सर्व विद्यार्थी सारांश</option>
          {classStudents.map(s => (
            <option key={s.id} value={s.id}>{s.rollNo}. {s.name}</option>
          ))}
        </select>
      </div>

      {/* Summary Table */}
      <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="text-left px-4 py-3 font-bold text-slate-700">क्र.</th>
              <th className="text-left px-4 py-3 font-bold text-slate-700">विद्यार्थी</th>
              <th className="text-center px-4 py-3 font-bold text-slate-700">एकूण दिवस</th>
              <th className="text-center px-4 py-3 font-bold text-emerald-700">हजर</th>
              <th className="text-center px-4 py-3 font-bold text-rose-700">गैरहजर</th>
              <th className="text-center px-4 py-3 font-bold text-amber-700">रजा</th>
              <th className="text-center px-4 py-3 font-bold text-slate-700">टक्केवारी</th>
            </tr>
          </thead>
          <tbody>
            {studentSummaries.map(({ student, total, present, absent, leave, percentage }) => (
              <tr
                key={student.id}
                onClick={() => setSelectedStudentId(student.id)}
                className={`border-b border-slate-50 cursor-pointer transition-colors ${
                  selectedStudentId === student.id ? 'bg-indigo-50/70' : 'hover:bg-slate-50'
                }`}
              >
                <td className="px-4 py-3 font-mono font-bold text-slate-600">{student.rollNo}</td>
                <td className="px-4 py-3 font-bold text-slate-900">{student.name}</td>
                <td className="px-4 py-3 text-center font-semibold text-slate-700">{total}</td>
                <td className="px-4 py-3 text-center font-bold text-emerald-600">{present}</td>
                <td className="px-4 py-3 text-center font-bold text-rose-600">{absent}</td>
                <td className="px-4 py-3 text-center font-bold text-amber-600">{leave}</td>
                <td className="px-4 py-3 text-center">
                  <Badge variant={percentage >= 75 ? 'success' : total === 0 ? 'default' : 'danger'}>
                    {total > 0 ? `${percentage}%` : 'नोंद नाही'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Selected student date-wise log */}
      {selectedStudentId && (
        <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <UserCheck size={18} className="text-indigo-600" />
            <h3 className="font-bold text-slate-900 text-sm">
              दिनांकनिहाय तपशील — {classStudents.find(s => s.id === selectedStudentId)?.name}
            </h3>
          </div>
          {selectedLogs.length === 0 ? (
            <p className="text-xs text-slate-400">या विद्यार्थ्याची अद्याप हजेरी नोंद नाही.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {selectedLogs.map(log => {
                const st = normalizeStatus(log.status);
                return (
                  <div key={log.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-mono font-bold text-slate-800">{log.date}</p>
                      {log.remarks && <p className="text-[11px] text-slate-500 mt-0.5">{log.remarks}</p>}
                    </div>
                    <Badge variant={st === 'Present' ? 'success' : st === 'Absent' ? 'danger' : 'warning'}>
                      {st === 'Present' ? 'हजर' : st === 'Absent' ? 'गैरहजर' : 'रजा'}
                    </Badge>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AttendanceHistory;

