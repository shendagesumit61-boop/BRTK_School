import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { DataTable } from '../../components/common/DataTable';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { 
  UserCheck, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Clock, 
  Printer 
} from 'lucide-react';

export const PrincipalAttendance = () => {
  const { classes, students, attendance, teachers } = useSchool();

  const [selectedClassId, setSelectedClassId] = useState(classes[0]?.id || 'cls_10a');
  const [selectedDate, setSelectedDate] = useState('2026-11-10');

  const selectedClass = classes.find(c => c.id === selectedClassId) || classes[0];
  const classStudents = students.filter(s => s.classId === selectedClassId);
  const classTeacher = teachers.find(t => t.assignedClassTeacherOf === selectedClassId);

  // Filter attendance records by selected class & date
  const recordsForDate = classStudents.map(st => {
    const rec = attendance.find(a => a.studentId === st.id && a.date === selectedDate);
    return {
      student: st,
      status: rec ? rec.status : 'Present',
      remarks: rec ? rec.remarks : ''
    };
  });

  const presentCount = recordsForDate.filter(r => r.status === 'Present').length;
  const absentCount = recordsForDate.filter(r => r.status === 'Absent').length;
  const leaveCount = recordsForDate.filter(r => r.status === 'Leave' || r.status === 'Late').length;
  const attendanceRate = classStudents.length > 0 ? Math.round((presentCount / classStudents.length) * 100) : 100;

  const columns = [
    {
      header: 'हजेरी क्र. (Roll)',
      key: 'rollNo',
      align: 'center',
      render: (row) => (
        <span className="font-mono font-bold text-slate-800 text-xs">
          {row.student.rollNo}
        </span>
      )
    },
    {
      header: 'विद्यार्थ्याचे नाव (Student Name)',
      key: 'name',
      render: (row) => (
        <div>
          <span className="font-bold text-slate-900 text-xs block">{row.student.name}</span>
          <span className="text-[11px] text-slate-400">{row.student.englishName}</span>
        </div>
      )
    },
    {
      header: 'हजेरी स्थिती (Attendance Status)',
      key: 'status',
      align: 'center',
      render: (row) => {
        const variants = {
          Present: 'success',
          Absent: 'danger',
          Leave: 'warning',
          Late: 'warning'
        };
        const labels = {
          Present: 'हजर (Present)',
          Absent: 'गैरहजर (Absent)',
          Leave: 'रजा (Leave)',
          Late: 'उशिरा (Late)'
        };
        return (
          <Badge variant={variants[row.status] || 'default'}>
            {labels[row.status] || row.status}
          </Badge>
        );
      }
    },
    {
      header: 'तपशील / शेरा (Remarks)',
      key: 'remarks',
      render: (row) => (
        <span className="text-xs text-slate-500 italic">
          {row.remarks || '—'}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">शालेय उपस्थिती व हजेरी अहवाल</h2>
          <p className="text-xs text-slate-500 mt-1">
            इयत्ता ५ वी ते १० वी दैनिक हजेरी पट, गैरहजेरी व रजा व्यवस्थापन.
          </p>
        </div>

        <Button
          variant="secondary"
          size="md"
          icon={Printer}
          onClick={() => window.print()}
          className="mt-3 sm:mt-0"
        >
          हजेरी अहवाल प्रिंट करा
        </Button>
      </div>

      {/* Class & Date Selector */}
      <div className="p-4 rounded-3xl bg-white border border-slate-200/80 shadow-sm shadow-slate-200/60 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600 uppercase">तुकडी निवडा:</span>
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              {classes.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600 uppercase">तारीख निवडा:</span>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        <div className="text-xs text-slate-500">
          वर्गशिक्षक: <strong className="text-indigo-700">{classTeacher ? classTeacher.name : 'नेमणूक नाही'}</strong>
        </div>
      </div>

      {/* Attendance Summary Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm shadow-slate-200/60 text-xs">
          <span className="text-slate-400 font-bold block uppercase text-[10px]">उपस्थिती टक्केवारी</span>
          <span className="text-2xl font-black text-indigo-700 mt-1 block">{attendanceRate}%</span>
        </div>
        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs">
          <span className="text-emerald-700 font-bold block uppercase text-[10px]">हजर विद्यार्थी (Present)</span>
          <span className="text-2xl font-black text-emerald-900 mt-1 block">{presentCount} मुले</span>
        </div>
        <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 text-xs">
          <span className="text-rose-700 font-bold block uppercase text-[10px]">गैरहजर (Absent)</span>
          <span className="text-2xl font-black text-rose-900 mt-1 block">{absentCount} मुले</span>
        </div>
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs">
          <span className="text-amber-700 font-bold block uppercase text-[10px]">रजा अर्ज (On Leave)</span>
          <span className="text-2xl font-black text-amber-900 mt-1 block">{leaveCount} मुले</span>
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={recordsForDate}
        searchPlaceholder="विद्यार्थ्याचे नाव शोधा..."
        searchKeys={['name']}
      />
    </div>
  );
};

