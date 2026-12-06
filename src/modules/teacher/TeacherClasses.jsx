import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { SCHOOL_CLASSES } from '../../constants/classes';
import { Badge } from '../../components/common/Badge';
import { BookOpen, Users, GraduationCap, ChevronDown, ChevronRight } from 'lucide-react';

export const TeacherClasses = () => {
  const { currentUser } = useAuth();
  const { students, subjects, classes } = useSchool();
  const [expandedClass, setExpandedClass] = useState(null);

  const classList = classes.length > 0 ? classes : SCHOOL_CLASSES;
  const assignedClasses = currentUser?.assignedClasses || [];
  const assignedSubjectIds = currentUser?.assignedSubjects || [];
  const isClassTeacherOf = currentUser?.assignedClassTeacherOf || null;

  const myClasses = classList.filter(c => assignedClasses.includes(c.id));
  const mySubjects = subjects.filter(s => assignedSubjectIds.includes(s.id));

  const getStudentsForClass = (classId) =>
    students.filter(s => s.classId === classId).sort((a, b) => (a.rollNo || 0) - (b.rollNo || 0));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-black mb-1">माझे नेमलेले वर्ग व विषय (My Classes & Subjects)</h1>
        <p className="text-indigo-100 text-xs sm:text-sm">आपल्याला नियुक्त केलेले सर्व वर्ग, विषय व विद्यार्थी माहिती येथे उपलब्ध आहे</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 p-5 flex items-center gap-4">
          <div className="bg-indigo-100 p-3 rounded-xl">
            <BookOpen className="text-indigo-600" size={22} />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold">नियुक्त वर्ग (Classes)</p>
            <p className="text-2xl font-black text-slate-900">{myClasses.length}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 p-5 flex items-center gap-4">
          <div className="bg-emerald-100 p-3 rounded-xl">
            <Users className="text-emerald-600" size={22} />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold">एकूण विद्यार्थी (Students)</p>
            <p className="text-2xl font-black text-slate-900">
              {myClasses.reduce((sum, c) => sum + getStudentsForClass(c.id).length, 0)}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 p-5 flex items-center gap-4">
          <div className="bg-rose-100 p-3 rounded-xl">
            <GraduationCap className="text-rose-600" size={22} />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold">वर्गशिक्षक (Class Teacher)</p>
            <p className="text-sm font-black text-slate-900">
              {isClassTeacherOf
                ? classList.find(c => c.id === isClassTeacherOf)?.name || isClassTeacherOf
                : 'नेमणूक नाही'}
            </p>
          </div>
        </div>
      </div>

      {/* Assigned Subjects Card */}
      <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 p-5">
        <h2 className="text-sm font-bold text-slate-800 mb-3">माझे नेमलेले विषय (Assigned Subjects)</h2>
        {mySubjects.length === 0 ? (
          <p className="text-xs text-slate-400">कोणताही विषय नियुक्त केलेला नाही.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {mySubjects.map(sub => (
              <div key={sub.id} className="px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold text-indigo-600 bg-white px-1.5 py-0.5 rounded border border-indigo-100">{sub.code}</span>
                <span className="text-xs font-bold text-slate-800">{sub.name}</span>
                <span className="text-[10px] text-slate-500">(कमाल: {sub.maxMarks})</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Class List */}
      {myClasses.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-dashed border-slate-300 p-12 text-center">
          <BookOpen className="mx-auto text-slate-300 mb-3" size={48} />
          <p className="text-slate-500 text-sm font-semibold">कोणताही वर्ग नियुक्त केलेला नाही</p>
        </div>
      ) : (
        <div className="space-y-3">
          {myClasses.map(cls => {
            const classStudents = getStudentsForClass(cls.id);
            const isExpanded = expandedClass === cls.id;
            const isClassTeacher = isClassTeacherOf === cls.id;
            return (
              <div key={cls.id} className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 overflow-hidden">
                <button
                  onClick={() => setExpandedClass(isExpanded ? null : cls.id)}
                  className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-black text-white text-xs
                      ${isClassTeacher ? 'bg-gradient-to-br from-emerald-500 to-green-600' : 'bg-gradient-to-br from-indigo-500 to-purple-600'}`}>
                      {cls.code}
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-slate-900 text-sm">{cls.name}</p>
                        {isClassTeacher && <Badge variant="success">★ वर्गशिक्षक</Badge>}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {classStudents.length} विद्यार्थी • {cls.room}
                      </p>
                    </div>
                  </div>
                  {isExpanded ? <ChevronDown size={18} className="text-slate-400" /> : <ChevronRight size={18} className="text-slate-400" />}
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-100 p-4">
                    {classStudents.length === 0 ? (
                      <p className="text-center text-slate-400 py-4 text-xs">या वर्गात विद्यार्थी नाहीत</p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                          <thead>
                            <tr className="bg-slate-50">
                              <th className="text-left px-4 py-2.5 text-slate-600 font-bold">हजेरी क्र.</th>
                              <th className="text-left px-4 py-2.5 text-slate-600 font-bold">विद्यार्थ्याचे नाव</th>
                              <th className="text-left px-4 py-2.5 text-slate-600 font-bold">लिंग</th>
                              <th className="text-left px-4 py-2.5 text-slate-600 font-bold">पालकांचे नाव</th>
                              <th className="text-left px-4 py-2.5 text-slate-600 font-bold">संपर्क</th>
                            </tr>
                          </thead>
                          <tbody>
                            {classStudents.map((s, i) => (
                              <tr key={s.id} className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors">
                                <td className="px-4 py-3 font-mono font-bold text-slate-600">{s.rollNo || i + 1}</td>
                                <td className="px-4 py-3">
                                  <span className="font-bold text-slate-900 block">{s.name}</span>
                                  {s.englishName && <span className="text-[11px] text-slate-400">{s.englishName}</span>}
                                </td>
                                <td className="px-4 py-3 text-slate-600">{s.gender === 'Female' ? 'मुलगी' : 'मुलगा'}</td>
                                <td className="px-4 py-3 text-slate-600">{s.parentName}</td>
                                <td className="px-4 py-3 text-slate-600 font-mono">{s.phone}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TeacherClasses;
