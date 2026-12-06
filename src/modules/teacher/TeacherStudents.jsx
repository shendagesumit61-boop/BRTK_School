import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { SCHOOL_CLASSES } from '../../constants/classes';
import { Users, Search } from 'lucide-react';

export const TeacherStudents = () => {
  const { currentUser } = useAuth();
  const { students, classes } = useSchool();
  const [selectedClass, setSelectedClass] = useState('');
  const [search, setSearch] = useState('');

  const classList = classes.length > 0 ? classes : SCHOOL_CLASSES;
  const assignedClasses = currentUser?.assignedClasses || [];
  const myClasses = classList.filter(c => assignedClasses.includes(c.id));

  const filteredStudents = students
    .filter(s => {
      if (!assignedClasses.includes(s.classId)) return false;
      if (selectedClass && s.classId !== selectedClass) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          s.name?.toLowerCase().includes(q) ||
          s.englishName?.toLowerCase().includes(q) ||
          String(s.rollNo || '').includes(q)
        );
      }
      return true;
    })
    .sort((a, b) => (a.rollNo || 0) - (b.rollNo || 0));

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-black mb-1">माझे विद्यार्थी (My Students)</h1>
        <p className="text-indigo-100 text-xs sm:text-sm">आपल्या नेमलेल्या वर्गांमधील सर्व विद्यार्थ्यांची माहिती</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 p-4 flex flex-wrap gap-3">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex-1 min-w-48">
          <Search size={16} className="text-slate-400" />
          <input
            type="text"
            placeholder="नाव किंवा हजेरी क्र. शोधा…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent outline-none text-xs font-medium flex-1"
          />
        </div>
        <select
          value={selectedClass}
          onChange={e => setSelectedClass(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 outline-none"
        >
          <option value="">सर्व नेमलेले वर्ग</option>
          {myClasses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 p-5">
        <div className="flex items-center gap-3 mb-4">
          <Users size={20} className="text-indigo-600" />
          <h2 className="font-bold text-slate-900 text-sm">एकूण विद्यार्थी: {filteredStudents.length}</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-indigo-50/70">
                <th className="text-left px-4 py-3 text-slate-700 font-bold">हजेरी क्र.</th>
                <th className="text-left px-4 py-3 text-slate-700 font-bold">विद्यार्थ्याचे नाव</th>
                <th className="text-left px-4 py-3 text-slate-700 font-bold">वर्ग</th>
                <th className="text-left px-4 py-3 text-slate-700 font-bold">लिंग</th>
                <th className="text-left px-4 py-3 text-slate-700 font-bold">पालक</th>
                <th className="text-left px-4 py-3 text-slate-700 font-bold">संपर्क</th>
                <th className="text-left px-4 py-3 text-slate-700 font-bold">पत्ता</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-10 text-slate-400">कोणताही विद्यार्थी सापडला नाही</td></tr>
              ) : (
                filteredStudents.map((s, i) => {
                  const cls = classList.find(c => c.id === s.classId);
                  return (
                    <tr key={s.id} className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors">
                      <td className="px-4 py-3 font-mono font-bold text-slate-600">{s.rollNo || i + 1}</td>
                      <td className="px-4 py-3">
                        <span className="font-bold text-slate-900 block">{s.name}</span>
                        {s.englishName && <span className="text-[11px] text-slate-400">{s.englishName}</span>}
                      </td>
                      <td className="px-4 py-3">
                        <span className="bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-lg text-[11px] font-bold">{cls?.name || s.className || s.classId}</span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{s.gender === 'Female' ? 'मुलगी' : 'मुलगा'}</td>
                      <td className="px-4 py-3 text-slate-600">{s.parentName}</td>
                      <td className="px-4 py-3 text-slate-600 font-mono">{s.phone}</td>
                      <td className="px-4 py-3 text-slate-500">{s.address}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TeacherStudents;
