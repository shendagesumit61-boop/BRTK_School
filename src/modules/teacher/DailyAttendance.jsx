import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { SCHOOL_CLASSES } from '../../constants/classes';
import { CalendarCheck, CheckCircle, XCircle, Clock, Save, Users } from 'lucide-react';

const STATUS_SHORT = { Present: 'हजर (P)', Absent: 'गैरहजर (A)', Leave: 'रजा (L)' };
const STATUS_COLOR = {
  Present: 'bg-emerald-100 text-emerald-700 ring-2 ring-emerald-500',
  Absent:  'bg-rose-100 text-rose-700 ring-2 ring-rose-500',
  Leave:   'bg-amber-100 text-amber-700 ring-2 ring-amber-500',
  default: 'bg-slate-100 text-slate-500 hover:bg-slate-200',
};

const normalizeStatus = (st) => {
  if (!st) return 'Present';
  const low = st.toLowerCase();
  if (low === 'absent') return 'Absent';
  if (low === 'leave' || low === 'late') return 'Leave';
  return 'Present';
};

export const DailyAttendance = () => {
  const { currentUser } = useAuth();
  const { students, attendance, classes, saveBulkAttendance } = useSchool();

  const classList = classes.length > 0 ? classes : SCHOOL_CLASSES;
  const classId = currentUser?.assignedClassTeacherOf || null;
  const cls = classList.find(c => c.id === classId);

  const today = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(today);
  const [records, setRecords] = useState({});
  const [remarksMap, setRemarksMap] = useState({});
  const [saving, setSaving] = useState(false);
  const [alreadySaved, setAlreadySaved] = useState(false);

  const classStudents = useMemo(() => (
    students
      .filter(s => s.classId === classId)
      .sort((a, b) => (a.rollNo || 0) - (b.rollNo || 0))
  ), [students, classId]);

  useEffect(() => {
    if (!classId || !date) return;
    const existing = attendance.filter(a => a.classId === classId && a.date === date);
    const stMap = {};
    const remMap = {};
    existing.forEach(a => {
      stMap[a.studentId] = normalizeStatus(a.status);
      if (a.remarks) remMap[a.studentId] = a.remarks;
    });
    const initStatus = {};
    const initRemarks = {};
    classStudents.forEach(s => {
      initStatus[s.id] = stMap[s.id] || 'Present';
      initRemarks[s.id] = remMap[s.id] || '';
    });
    setRecords(initStatus);
    setRemarksMap(initRemarks);
    setAlreadySaved(existing.length > 0);
  }, [classId, date, attendance, classStudents]);

  const setStatus = (studentId, status) => {
    setRecords(prev => ({ ...prev, [studentId]: status }));
  };

  const setRemark = (studentId, text) => {
    setRemarksMap(prev => ({ ...prev, [studentId]: text }));
  };

  const markAllPresent = () => {
    const all = {};
    classStudents.forEach(s => { all[s.id] = 'Present'; });
    setRecords(all);
  };

  const handleSave = async () => {
    if (!classId || classStudents.length === 0) return;
    setSaving(true);
    try {
      const payload = classStudents.map(s => ({
        studentId: s.id,
        studentName: s.name,
        classId,
        date,
        status: records[s.id] || 'Present',
        remarks: remarksMap[s.id] || '',
        markedBy: currentUser.id,
        markedByName: currentUser.name,
      }));
      await saveBulkAttendance(payload);
      setAlreadySaved(true);
    } finally {
      setSaving(false);
    }
  };

  const countBy = (status) => classStudents.filter(s => records[s.id] === status).length;

  if (!classId) {
    return (
      <div className="bg-white rounded-3xl shadow-sm shadow-slate-200/60 border border-dashed border-slate-300 p-16 text-center">
        <CalendarCheck className="mx-auto text-slate-300 mb-3" size={56} />
        <h3 className="text-slate-700 font-bold text-lg mb-1">वर्गशिक्षक नेमणूक नाही</h3>
        <p className="text-slate-500 text-xs sm:text-sm">आपल्याला कोणत्याही वर्गाचे वर्गशिक्षक म्हणून नियुक्त केलेले नाही. दैनिक हजेरी केवळ वर्गशिक्षक नोंदवू शकतात.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-700 rounded-3xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-black mb-1">दैनिक हजेरी (Daily Roll Call)</h1>
        <p className="text-emerald-100 text-xs sm:text-sm">{cls?.name} — अधिकृत वर्गशिक्षक हजेरी नोंदणी</p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 p-4 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-3">
          <label className="text-xs font-bold text-slate-700">दिनांक निवडा:</label>
          <input
            type="date"
            value={date}
            max={today}
            onChange={e => setDate(e.target.value)}
            className="bg-slate-50 rounded-xl px-3 py-2 text-xs font-bold outline-none border border-slate-200"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={markAllPresent}
            className="flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-100 transition-colors"
          >
            <CheckCircle size={15} /> सर्वांना हजर करा
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || classStudents.length === 0}
            className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-xl text-xs font-bold hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            <Save size={15} /> {saving ? 'जतन होत आहे…' : alreadySaved ? 'हजेरी अपडेट करा' : 'हजेरी जतन करा'}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3">
          <CheckCircle className="text-emerald-600" size={24} />
          <div>
            <p className="text-xs font-semibold text-emerald-800">हजर (Present)</p>
            <p className="text-2xl font-black text-slate-900">{countBy('Present')}</p>
          </div>
        </div>
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-center gap-3">
          <XCircle className="text-rose-600" size={24} />
          <div>
            <p className="text-xs font-semibold text-rose-800">गैरहजर (Absent)</p>
            <p className="text-2xl font-black text-slate-900">{countBy('Absent')}</p>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3">
          <Clock className="text-amber-600" size={24} />
          <div>
            <p className="text-xs font-semibold text-amber-800">रजा (Leave)</p>
            <p className="text-2xl font-black text-slate-900">{countBy('Leave')}</p>
          </div>
        </div>
      </div>

      {alreadySaved && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle size={16} className="text-emerald-600" />
          या तारखेची ({date}) हजेरी आधीच नोंदवलेली आहे — बदल केल्यास दुहेरी नोंद न होता विद्यमान हजेरी अद्ययावत होईल.
        </div>
      )}

      {/* Student List */}
      <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/60 border border-slate-200/80 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center gap-2">
          <Users size={18} className="text-indigo-600" />
          <h2 className="font-bold text-slate-900 text-sm">विद्यार्थी हजेरी यादी — {cls?.name}</h2>
          <span className="ml-auto text-xs font-semibold text-slate-400">{classStudents.length} विद्यार्थी</span>
        </div>

        {classStudents.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">या वर्गात विद्यार्थी नाहीत</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {classStudents.map((s, i) => {
              const status = records[s.id] || 'Present';
              return (
                <div key={s.id} className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-mono font-bold text-xs flex items-center justify-center">
                      {s.rollNo || i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-slate-900 text-xs sm:text-sm">{s.name}</p>
                      {s.englishName && <p className="text-[11px] text-slate-400">{s.englishName}</p>}
                    </div>
                  </div>
                  <input
                    type="text"
                    value={remarksMap[s.id] || ''}
                    onChange={e => setRemark(s.id, e.target.value)}
                    placeholder="शेरा (ऐच्छिक)..."
                    className="sm:w-44 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-indigo-400"
                  />
                  <div className="flex gap-2">
                    {['Present', 'Absent', 'Leave'].map(st => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatus(s.id, st)}
                        className={`px-3 py-2 rounded-xl text-[11px] font-bold transition-all ${
                          status === st ? STATUS_COLOR[st] : STATUS_COLOR.default
                        }`}
                      >
                        {STATUS_SHORT[st]}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default DailyAttendance;
