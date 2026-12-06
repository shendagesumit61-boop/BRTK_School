import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { EXAM_CATEGORIES, calculateGrade } from '../../constants/exams';
import { SCHOOL_CLASSES } from '../../constants/classes';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Award, Save, BookOpen, CheckCircle2, AlertCircle } from 'lucide-react';

export const MarksEntry = () => {
  const { currentUser } = useAuth();
  const { classes, subjects, students, marks, saveStudentMarks } = useSchool();

  const classList = classes.length > 0 ? classes : SCHOOL_CLASSES;
  const assignedClassIds = currentUser?.assignedClasses || [];
  const assignedSubjectIds = currentUser?.assignedSubjects || [];

  const myClasses = classList.filter(c => assignedClassIds.includes(c.id));
  const mySubjects = subjects.filter(s => assignedSubjectIds.includes(s.id));

  const [selectedExamId, setSelectedExamId] = useState(EXAM_CATEGORIES[0].id);
  const [selectedClassId, setSelectedClassId] = useState(myClasses[0]?.id || '');
  const [selectedSubjectId, setSelectedSubjectId] = useState(mySubjects[0]?.id || '');
  const [examDate, setExamDate] = useState(new Date().toISOString().split('T')[0]);
  const [maxMarks, setMaxMarks] = useState(EXAM_CATEGORIES[0].defaultMaxMarks);
  const [marksInput, setMarksInput] = useState({});
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const currentExam = EXAM_CATEGORIES.find(e => e.id === selectedExamId) || EXAM_CATEGORIES[0];

  // Update default maxMarks when exam changes
  useEffect(() => {
    setMaxMarks(currentExam.defaultMaxMarks);
  }, [currentExam]);

  // Keep valid default selections if user changes
  useEffect(() => {
    if (myClasses.length > 0 && !assignedClassIds.includes(selectedClassId)) {
      setSelectedClassId(myClasses[0].id);
    }
    if (mySubjects.length > 0 && !assignedSubjectIds.includes(selectedSubjectId)) {
      setSelectedSubjectId(mySubjects[0].id);
    }
  }, [myClasses, mySubjects, assignedClassIds, assignedSubjectIds, selectedClassId, selectedSubjectId]);

  const classStudents = useMemo(() => (
    students
      .filter(s => s.classId === selectedClassId)
      .sort((a, b) => (a.rollNo || 0) - (b.rollNo || 0))
  ), [students, selectedClassId]);

  // Prefill existing marks
  useEffect(() => {
    const initial = {};
    classStudents.forEach(st => {
      const existing = marks.find(
        m => m.examId === selectedExamId && m.studentId === st.id && m.subjectId === selectedSubjectId
      );
      initial[st.id] = existing !== undefined ? String(existing.marksObtained) : '';
    });
    setMarksInput(initial);
    setSavedNotice(false);
  }, [selectedExamId, selectedClassId, selectedSubjectId, classStudents, marks]);

  const handleMarkChange = (studentId, val) => {
    if (val === '') {
      setMarksInput(prev => ({ ...prev, [studentId]: '' }));
      setSavedNotice(false);
      return;
    }
    const num = Number(val);
    if (Number.isNaN(num)) return;
    const clamped = Math.max(0, Math.min(Number(maxMarks) || 100, num));
    setMarksInput(prev => ({ ...prev, [studentId]: String(clamped) }));
    setSavedNotice(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!selectedClassId || !selectedSubjectId) return;
    setSaving(true);
    try {
      const payload = classStudents
        .filter(st => marksInput[st.id] !== '' && marksInput[st.id] !== undefined)
        .map(st => ({
          examId: selectedExamId,
          studentId: st.id,
          classId: selectedClassId,
          subjectId: selectedSubjectId,
          examDate,
          maxMarks: Number(maxMarks),
          marksObtained: Number(marksInput[st.id]),
          enteredBy: currentUser?.id,
        }));

      if (payload.length > 0) {
        await saveStudentMarks(payload);
        setSavedNotice(true);
      }
    } finally {
      setSaving(false);
    }
  };

  if (myClasses.length === 0 || mySubjects.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-16 text-center space-y-2">
        <AlertCircle className="mx-auto text-amber-500" size={48} />
        <h3 className="font-bold text-slate-800 text-base">गुण भरण्याची परवानगी नाही</h3>
        <p className="text-xs text-slate-500">
          आपल्याला अद्याप वर्ग किंवा विषय नेमून दिलेले नाहीत. कृपया मुख्याध्यापकांशी संपर्क साधा.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 rounded-3xl p-6 text-white shadow-lg">
        <Badge variant="primary" className="mb-2 bg-indigo-700 text-indigo-100 border-indigo-500">
          अधिकृत विषय शिक्षक गुण नोंदणी (Marks Entry)
        </Badge>
        <h1 className="text-2xl font-black mb-1">परीक्षेचे गुण भरणे (४ परीक्षा प्रकार)</h1>
        <p className="text-indigo-200 text-xs sm:text-sm">
          आपल्याला नेमून दिलेल्या वर्गांसाठी व विषयांसाठीच गुण भरता येतात.
        </p>
      </div>

      {/* Exam Type Pills */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {EXAM_CATEGORIES.map(ex => {
          const active = ex.id === selectedExamId;
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => setSelectedExamId(ex.id)}
              className={`p-4 rounded-2xl border text-left transition-all ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20'
                  : 'bg-white text-slate-800 border-slate-200/80 hover:border-indigo-300'
              }`}
            >
              <p className={`text-[10px] font-bold uppercase ${active ? 'text-indigo-200' : 'text-slate-400'}`}>
                {ex.term} • कमाल {ex.defaultMaxMarks} गुण
              </p>
              <p className="font-black text-sm mt-0.5">{ex.name}</p>
              <p className={`text-xs mt-0.5 ${active ? 'text-indigo-100' : 'text-slate-500'}`}>{ex.marathiName}</p>
            </button>
          );
        })}
      </div>

      {/* Controls */}
      <form onSubmit={handleSave} className="space-y-4">
        <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">नेमलेला वर्ग (Assigned Class)</label>
            <select
              value={selectedClassId}
              onChange={e => setSelectedClassId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
            >
              {myClasses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">नेमलेला विषय (Assigned Subject)</label>
            <select
              value={selectedSubjectId}
              onChange={e => setSelectedSubjectId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
            >
              {mySubjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">परीक्षा दिनांक (Exam Date)</label>
            <input
              type="date"
              value={examDate}
              onChange={e => setExamDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">कमाल गुण (Max Marks)</label>
            <input
              type="number"
              min="10"
              max="100"
              value={maxMarks}
              onChange={e => setMaxMarks(Number(e.target.value) || 20)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
            />
          </div>
        </div>

        {savedNotice && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600" />
            सर्व विद्यार्थ्यांचे गुण यशस्वीरित्या जतन केले आहेत!
          </div>
        )}

        {/* Student Marks Table */}
        <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BookOpen size={18} className="text-indigo-600" />
              <h2 className="font-bold text-slate-900 text-sm">
                {currentExam.marathiName} — गुण नोंदणी ({classStudents.length} विद्यार्थी)
              </h2>
            </div>
            <Button type="submit" variant="primary" size="sm" icon={Save} loading={saving}>
              गुण जतन करा (Save Marks)
            </Button>
          </div>

          {classStudents.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-xs">या वर्गात विद्यार्थी नाहीत.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left px-4 py-3 font-bold text-slate-600">क्र.</th>
                    <th className="text-left px-4 py-3 font-bold text-slate-600">विद्यार्थ्याचे नाव</th>
                    <th className="text-center px-4 py-3 font-bold text-slate-600">प्राप्त गुण (0 - {maxMarks})</th>
                    <th className="text-center px-4 py-3 font-bold text-slate-600">टक्केवारी</th>
                    <th className="text-center px-4 py-3 font-bold text-slate-600">श्रेणी (Grade)</th>
                    <th className="text-center px-4 py-3 font-bold text-slate-600">स्थिती</th>
                  </tr>
                </thead>
                <tbody>
                  {classStudents.map((st, idx) => {
                    const raw = marksInput[st.id];
                    const hasVal = raw !== '' && raw !== undefined;
                    const obt = hasVal ? Number(raw) : 0;
                    const pct = hasVal && maxMarks > 0 ? Math.round((obt / maxMarks) * 100) : null;
                    const grade = pct !== null ? calculateGrade(pct) : '—';
                    const passThreshold = Math.round(maxMarks * 0.35);
                    const passed = hasVal ? obt >= passThreshold : null;

                    return (
                      <tr key={st.id} className="border-b border-slate-50 hover:bg-indigo-50/20">
                        <td className="px-4 py-3 font-mono font-bold text-slate-500">{st.rollNo || idx + 1}</td>
                        <td className="px-4 py-3">
                          <span className="font-bold text-slate-900 block">{st.name}</span>
                          {st.englishName && <span className="text-[11px] text-slate-400">{st.englishName}</span>}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <input
                            type="number"
                            min="0"
                            max={maxMarks}
                            value={raw ?? ''}
                            onChange={e => handleMarkChange(st.id, e.target.value)}
                            placeholder="गुण"
                            className="w-24 text-center font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                          />
                        </td>
                        <td className="px-4 py-3 text-center font-bold text-indigo-700">
                          {pct !== null ? `${pct}%` : '—'}
                        </td>
                        <td className="px-4 py-3 text-center">
                          {grade !== '—' ? (
                            <Badge variant={grade.startsWith('A') ? 'success' : grade.startsWith('B') ? 'primary' : 'warning'}>
                              {grade}
                            </Badge>
                          ) : '—'}
                        </td>
                        <td className="px-4 py-3 text-center">
                          {passed === null ? (
                            <span className="text-slate-400">—</span>
                          ) : (
                            <span className={`font-bold ${passed ? 'text-emerald-600' : 'text-rose-600'}`}>
                              {passed ? 'उत्तीर्ण' : 'अनुत्तीर्ण'}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default MarksEntry;

